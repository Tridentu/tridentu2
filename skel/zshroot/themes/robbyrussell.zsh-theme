
# Function to update git and aws profile info before each prompt
precmd() {
  GIT_BRANCH_INFO=$(git_prompt_info_truncated)
  DIR_NAME_INFO=$(dir_name_truncated)
}

conditional_space() {
  if [[  -n "$GIT_BRANCH_INFO" ]]; then
    echo " "
  fi
}

PROMPT="%(?:%{$fg_bold[green]%}%1{➜%}:%{$fg_bold[red]%}%1{➜%}) %{$fg[cyan]%}\$DIR_NAME_INFO%{$reset_color%} "
PROMPT+='$GIT_BRANCH_INFO'
PROMPT+='$(conditional_space)'

ZSH_THEME_GIT_PROMPT_PREFIX="%{$fg_bold[blue]%}(%{$fg[red]%}"
ZSH_THEME_GIT_PROMPT_SUFFIX="%{$reset_color%}"
ZSH_THEME_GIT_PROMPT_CLEAN="%{$fg[blue]%})"

dir_name_truncated() {
  local dir_name=$(print -P %c)
  if [[ -n "$TRUNCATED_DIR_NAME_LENGTH" && ${#dir_name} -gt $TRUNCATED_DIR_NAME_LENGTH ]]; then
    dir_name="${dir_name:0:$TRUNCATED_DIR_NAME_LENGTH}"
  fi
  echo "$dir_name"
}

git_prompt_info_truncated() {
  local ref=$(git symbolic-ref HEAD 2> /dev/null)
  if [[ -n $ref ]]; then
    local branch_name=${ref#refs/heads/}

    # If TRUNCATE_BRANCH_NAME_BY_JIRA_TICKET is set, extract the Jira ticket id
    if [[ -n "$TRUNCATE_BRANCH_NAME_BY_JIRA_TICKET" ]]; then
      if [[ "$branch_name" =~ '[A-Z][A-Z0-9]+-[0-9]+' ]]; then
        branch_name="$MATCH"
      fi
    fi

    # Apply truncation if configured
    if [[ -n "$TRUNCATED_BRANCH_NAME_LENGTH" && ${#branch_name} -gt $TRUNCATED_BRANCH_NAME_LENGTH ]]; then
      branch_name="${branch_name:0:$TRUNCATED_BRANCH_NAME_LENGTH}"
    fi

    echo "$ZSH_THEME_GIT_PROMPT_PREFIX$branch_name$ZSH_THEME_GIT_PROMPT_CLEAN$ZSH_THEME_GIT_PROMPT_SUFFIX"
  fi
}
