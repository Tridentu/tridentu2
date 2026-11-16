"use strict";var F=Object.create;var _=Object.defineProperty;var K=Object.getOwnPropertyDescriptor;var A=Object.getOwnPropertyNames;var N=Object.getPrototypeOf,x=Object.prototype.hasOwnProperty;var H=(e,t)=>{for(var o in t)_(e,o,{get:t[o],enumerable:!0})},L=(e,t,o,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of A(t))!x.call(e,i)&&i!==o&&_(e,i,{get:()=>t[i],enumerable:!(r=K(t,i))||r.enumerable});return e};var I=(e,t,o)=>(o=e!=null?F(N(e)):{},L(t||!e||!e.__esModule?_(o,"default",{value:e,enumerable:!0}):o,e)),P=e=>L(_({},"__esModule",{value:!0}),e);var z={};H(z,{default:()=>O});module.exports=P(z);var n=require("@vicinae/api"),p=require("react");var S=require("node:crypto"),h=require("node:child_process"),c=I(require("node:fs")),b=I(require("node:path")),R=require("@vicinae/api"),C=`
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <errno.h>
#include <fcntl.h>
#include <unistd.h>
#include <dirent.h>
#include <sys/ioctl.h>
#include <sys/select.h>
#include <linux/input.h>

#define EVIOCGRAB_VAL 1
#define MAX_DEVICES 64

/* evdev key codes */
#define KEY_LEFTCTRL_CODE  29
#define KEY_RIGHTCTRL_CODE 97
#define KEY_U_CODE         22

static int fds[MAX_DEVICES];
static int nfds = 0;

static void release_all(void) {
    for (int i = 0; i < nfds; i++) {
        ioctl(fds[i], EVIOCGRAB, 0);
        close(fds[i]);
    }
}

static int is_keyboard(int fd) {
    unsigned long evbit = 0;
    ioctl(fd, EVIOCGBIT(0, sizeof(evbit)), &evbit);
    if (!(evbit & (1 << EV_KEY))) return 0;
    /* KEY_A = evdev code 30 \u2014 present on all real keyboards */
    unsigned long keybit[KEY_CNT / 8 / sizeof(unsigned long) + 1];
    memset(keybit, 0, sizeof(keybit));
    ioctl(fd, EVIOCGBIT(EV_KEY, sizeof(keybit)), keybit);
    int word = 30 / (8 * (int)sizeof(unsigned long));
    int bit  = 30 % (8 * (int)sizeof(unsigned long));
    return (keybit[word] >> bit) & 1;
}

int main(void) {
    struct dirent *de;
    DIR *dir = opendir("/dev/input");
    if (!dir) { perror("opendir /dev/input"); return 1; }

    while ((de = readdir(dir)) != NULL && nfds < MAX_DEVICES) {
        if (strncmp(de->d_name, "event", 5) != 0) continue;
        char devpath[64];
        snprintf(devpath, sizeof(devpath), "/dev/input/%s", de->d_name);
        int fd = open(devpath, O_RDWR | O_NONBLOCK);
        if (fd < 0) continue;
        /* Guard against fds >= FD_SETSIZE which would corrupt fd_set */
        if (fd >= FD_SETSIZE) { close(fd); continue; }
        if (!is_keyboard(fd)) { close(fd); continue; }
        if (ioctl(fd, EVIOCGRAB, EVIOCGRAB_VAL) < 0) { close(fd); continue; }
        fds[nfds++] = fd;
    }
    closedir(dir);

    if (nfds == 0) {
        fprintf(stderr, "no-keyboards\\n");
        return 1;
    }

    printf("locked\\n");
    fflush(stdout);

    int ctrl_down = 0;

    for (;;) {
        /* Build fd_set from all grabbed devices + stdin */
        fd_set rfds;
        FD_ZERO(&rfds);
        FD_SET(STDIN_FILENO, &rfds);
        int maxfd = STDIN_FILENO;
        for (int i = 0; i < nfds; i++) {
            FD_SET(fds[i], &rfds);
            if (fds[i] > maxfd) maxfd = fds[i];
        }

        struct timeval tv = { .tv_sec = 1, .tv_usec = 0 };
        int r = select(maxfd + 1, &rfds, NULL, NULL, &tv);
        if (r < 0) {
            /* Retry on signal interrupt, exit on real errors */
            if (errno == EINTR) continue;
            break;
        }

        /* Programmatic unlock: data on stdin means timer fired or UI button */
        if (FD_ISSET(STDIN_FILENO, &rfds)) {
            char buf[16];
            ssize_t n = read(STDIN_FILENO, buf, sizeof(buf));
            if (n > 0) break; /* explicit unlock signal */
            /* n == 0 means EOF (parent died) \u2014 also exit cleanly */
            if (n == 0) break;
            /* n < 0: EAGAIN/EINTR on stdin \u2014 ignore and continue */
        }

        /* Read events from every grabbed keyboard device */
        for (int i = 0; i < nfds; i++) {
            if (!FD_ISSET(fds[i], &rfds)) continue;
            struct input_event ev;
            while (read(fds[i], &ev, sizeof(ev)) == (ssize_t)sizeof(ev)) {
                if (ev.type != EV_KEY) continue;
                int pressed  = (ev.value == 1); /* 1=down, 0=up, 2=repeat */
                int released = (ev.value == 0);
                if (ev.code == KEY_LEFTCTRL_CODE || ev.code == KEY_RIGHTCTRL_CODE) {
                    if (pressed)  ctrl_down = 1;
                    if (released) ctrl_down = 0;
                }
                if (ev.code == KEY_U_CODE && pressed && ctrl_down) {
                    release_all();
                    printf("unlocked\\n");
                    fflush(stdout);
                    return 0;
                }
            }
        }
    }

    release_all();
    printf("unlocked\\n");
    fflush(stdout);
    return 0;
}
`;function U(){return(0,S.createHash)("sha256").update(C).digest("hex")}function V(){let e=R.environment.supportPath,t=b.join(e,"clean-keyboard-helper"),o=b.join(e,"clean-keyboard-helper.c"),r=b.join(e,"clean-keyboard-helper.hash");c.existsSync(e)||c.mkdirSync(e,{recursive:!0});let i=U(),l=c.existsSync(r)?c.readFileSync(r,"utf8").trim():"";if(!c.existsSync(t)||l!==i){c.writeFileSync(o,C);try{(0,h.execSync)(`gcc -O2 -o "${t}" "${o}"`,{stdio:"pipe"}),c.writeFileSync(r,i)}catch{throw new Error(`Could not compile keyboard helper: gcc is required.
Install it with: sudo dnf install gcc  (or: sudo apt install gcc)`)}}return t}var u=null;async function D(e,t){if(u)return{ok:!1,error:"Keyboard is already locked"};let o;try{o=V()}catch(r){return{ok:!1,error:String(r)}}return new Promise(r=>{let i=(0,h.spawn)(o,[],{stdio:["pipe","pipe","pipe"]}),l=!1,d="",m=()=>{u?.durationTimer&&clearTimeout(u.durationTimer),u=null,t()};i.stdout.on("data",y=>{d+=y.toString();let k=d.split(`
`);d=k.pop()??"";for(let v of k){let E=v.trim();if(E==="locked"&&!l){l=!0;let s=null;e!==null&&isFinite(e)&&(s=setTimeout(()=>{u&&i.stdin.write(`
`)},e*1e3)),u={process:i,durationTimer:s,onDone:t},r({ok:!0})}else E==="unlocked"&&m()}}),i.stderr.on("data",y=>{let k=y.toString().trim();l||(l=!0,r({ok:!1,error:k==="no-keyboards"?`No accessible keyboard devices found.

Run: sudo usermod -aG input $USER
Then log out and back in. This is a one-time setup.`:`Helper error: ${k}`}))}),i.on("close",()=>{l||(l=!0,r({ok:!1,error:"Helper exited unexpectedly before locking"})),u?.process===i&&m()}),i.on("error",y=>{l||(l=!0,r({ok:!1,error:`Failed to start helper: ${y.message}`}))})})}function g(){u&&u.process.stdin?.write(`
`)}function w(){return u!==null}var f=require("react/jsx-runtime"),B=[{display:"15 seconds",seconds:15,icon:"\u{1FAA5}"},{display:"30 seconds",seconds:30,icon:"\u{1F9FD}"},{display:"1 minute",seconds:60,icon:"\u{1F9FC}"},{display:"2 minutes",seconds:120,icon:"\u{1F6BF}"},{display:"5 minutes",seconds:300,icon:"\u{1F6C1}"},{display:"1 hour",seconds:3600,icon:"\u{1F9F9}"},{display:"24 hours",seconds:86400,icon:"\u{1FAE7}"},{display:"Forever",seconds:null,icon:"\u{1F92F}"}];function O(){let[e,t]=(0,p.useState)(!1),[o,r]=(0,p.useState)(null),[i,l]=(0,p.useState)("\u{1F9FC}"),d=(0,p.useRef)(null);(0,p.useEffect)(()=>()=>{d.current&&clearInterval(d.current),w()&&g()},[]);let m=()=>{d.current&&(clearInterval(d.current),d.current=null)},y=s=>{m(),r(s),d.current=setInterval(()=>{r(a=>a===null||a<=1?(m(),null):a-1)},1e3)},k=()=>{m(),t(!1),r(null)},v=async s=>{let a=await(0,n.showToast)({style:n.Toast.Style.Animated,title:"Locking keyboard\u2026"}),T=await D(s.seconds,k);if(!T.ok){a.style=n.Toast.Style.Failure,a.title="Failed to lock keyboard",a.message=T.error;return}a.style=n.Toast.Style.Success,a.title="Keyboard locked",a.message="Press Ctrl+U to unlock at any time",l(s.icon),t(!0),s.seconds!==null&&y(s.seconds)},E=()=>{g()};if(e){let s=o!==null?`Cleaning for ${o}s\u2026 \u2014 Press Ctrl+U to unlock`:"Cleaning forever\u2026 \u2014 Press Ctrl+U to unlock";return(0,f.jsx)(n.List,{navigationTitle:"Clean Keyboard",children:(0,f.jsx)(n.List.EmptyView,{icon:i,title:"Keyboard locked",description:s,actions:(0,f.jsx)(n.ActionPanel,{children:(0,f.jsx)(n.Action,{title:"Unlock Keyboard",icon:n.Icon.LockUnlocked,shortcut:{modifiers:["ctrl"],key:"u"},onAction:E})})})})}return(0,f.jsx)(n.List,{navigationTitle:"Clean Keyboard",searchBarPlaceholder:"Lock keyboard for\u2026",children:(0,f.jsx)(n.List.Section,{title:"Duration",children:B.map(s=>(0,f.jsx)(n.List.Item,{title:s.display,icon:s.icon,actions:(0,f.jsx)(n.ActionPanel,{children:(0,f.jsx)(n.Action,{title:"Lock Keyboard",icon:n.Icon.Lock,onAction:()=>v(s)})})},s.display))})})}
