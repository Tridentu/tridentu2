import QtQuick
import QtQuick.Layouts
import QtQuick.Controls
import org.kde.plasma.plasmoid
import org.kde.plasma.core as PlasmaCore
import org.kde.kirigami as Kirigami

PlasmoidItem {
    id: root

    // --- CONFIGURATION ---
    Plasmoid.backgroundHints: PlasmaCore.Types.NoBackground
    preferredRepresentation: fullRepresentation

    // --- GAME STATE & LOGIC ---
    property int gridSize: 20
    property int tickRate: 120
    property color bgColor: "#1a1b1d"
    property color snakeAliveColor: "#ffffff"
    property color snakeDeadColor: "#e74c3c" // Red
    property color foodColor: "#e74c3c"

    // State Machine: 0=Menu/Start, 1=Playing, 2=Dead, 3=Result, 4=Paused
    property int gameState: 0
    property int score: 0
    property int highScore: 0

    // Animation properties
    property bool blinkVisible: true

    property var snake: []
    property var food: ({x: 10, y: 10})
    property int direction: 0
    property int nextDirection: 0

    function startGame() {
        score = 0
        direction = 0
        nextDirection = 0
        snake = [{x: 5, y: 10}, {x: 4, y: 10}, {x: 3, y: 10}]
        spawnFood()

        // Reset animation states
        blinkVisible = true
        blinkTimer.stop()
        resetTimer.stop()
        resultTimer.stop()

        gameState = 1 // Playing
        gameTimer.start()
        // REMOVED: gameInput.forceActiveFocus() from here to fix ReferenceError
    }

    function gameOver() {
        gameState = 2 // Dead (Red Snake state)
        gameTimer.stop()
        if (score > highScore) highScore = score

            // Start Blinking Animation
            blinkVisible = true
            blinkTimer.start()

            // Wait looking at the blinking red snake, then show score
            resultTimer.start()
    }

    function spawnFood() {
        let valid = false
        let newX, newY
        while (!valid) {
            newX = Math.floor(Math.random() * gridSize)
            newY = Math.floor(Math.random() * gridSize)
            valid = true
            for (let i = 0; i < snake.length; i++) {
                if (snake[i].x === newX && snake[i].y === newY) {
                    valid = false
                    break
                }
            }
        }
        food = {x: newX, y: newY}
    }

    function gameTick() {
        direction = nextDirection
        let head = snake[0]
        let newHead = {x: head.x, y: head.y}

        if (direction === 0) newHead.x += 1
            else if (direction === 1) newHead.y += 1
                else if (direction === 2) newHead.x -= 1
                    else if (direction === 3) newHead.y -= 1

                        // --- WRAP AROUND LOGIC (No Wall Collision) ---
                        if (newHead.x >= gridSize) {
                            newHead.x = 0
                        } else if (newHead.x < 0) {
                            newHead.x = gridSize - 1
                        }

                        if (newHead.y >= gridSize) {
                            newHead.y = 0
                        } else if (newHead.y < 0) {
                            newHead.y = gridSize - 1
                        }
                        // ---------------------------------------------

                        // Collision with self
                        for (let i = 0; i < snake.length; i++) {
                            if (newHead.x === snake[i].x && newHead.y === snake[i].y) {
                                gameOver()
                                return
                            }
                        }

                        let newSnake = [newHead]
                        for(let j=0; j<snake.length; j++) newSnake.push(snake[j])

                            if (newHead.x === food.x && newHead.y === food.y) {
                                score++
                                spawnFood()
                            } else {
                                newSnake.pop()
                            }
                            snake = newSnake
    }

    // Main Game Loop Timer
    Timer {
        id: gameTimer
        interval: tickRate
        repeat: true
        running: false
        onTriggered: gameTick()
    }

    // Blink Animation Timer
    Timer {
        id: blinkTimer
        interval: 400
        repeat: true
        running: false
        onTriggered: root.blinkVisible = !root.blinkVisible
    }

    // Timer to transition from "Red Snake" to "Score Screen"
    Timer {
        id: resultTimer
        interval: 2000
        repeat: false
        onTriggered: {
            blinkTimer.stop()
            root.blinkVisible = true
            root.gameState = 3 // Go to Result state
            resetTimer.start() // Start countdown to go back to high score
        }
    }

    // Timer to auto-return to High Score page
    Timer {
        id: resetTimer
        interval: 3000
        repeat: false
        onTriggered: root.gameState = 0
    }

    // --- VISUAL UI ---
    fullRepresentation: Item {
        Layout.preferredWidth : 200
        Layout.preferredHeight: 180
        Layout.minimumWidth: 200
        Layout.minimumHeight: 180

        Rectangle {
            id: mainBg
            anchors.fill: parent
            anchors.margins: 5
            color: root.bgColor
            radius: 20
            border.color: "#333333"
            border.width: 1

            // 1. GAME CONTAINER (Visible during Playing (1), Dead (2), and Paused (4))
            Item {
                id: gameContainer
                anchors.fill: parent
                property int margins: 20
                anchors.margins: margins
                // Visible in Playing, Dead, and Paused states
                visible: root.gameState === 1 || root.gameState === 2 || root.gameState === 4

                readonly property real cellWidth: width / root.gridSize
                readonly property real cellHeight: height / root.gridSize

                // Food
                Rectangle {
                    x: root.food.x * gameContainer.cellWidth
                    y: root.food.y * gameContainer.cellHeight
                    width: gameContainer.cellWidth
                    height: gameContainer.cellHeight
                    color: root.foodColor
                    radius: width / 2
                    visible: true
                }

                // Snake
                Repeater {
                    model: root.snake.length
                    Rectangle {
                        property var segment: root.snake[index]
                        x: segment.x * gameContainer.cellWidth
                        y: segment.y * gameContainer.cellHeight
                        width: gameContainer.cellWidth
                        height: gameContainer.cellHeight
                        // Turn RED if dead, White if alive/paused
                        color: root.gameState === 2 ? root.snakeDeadColor : root.snakeAliveColor
                        radius: width / 2

                        // Blink opacity when dead
                        opacity: (root.gameState === 2 && !root.blinkVisible) ? 0 : 1

                        // Smooth blinking
                        Behavior on opacity { NumberAnimation { duration: 50 } }
                    }
                }
            }

            // 2. START / MENU SCREEN (Visible at state 0)
            ColumnLayout {
                anchors.centerIn: parent
                spacing: 10
                visible: root.gameState === 0

                Text {
                    text: "♔"
                    color: "white"
                    font.pixelSize: 30
                    Layout.alignment: Qt.AlignHCenter
                }
                Text {
                    text: root.highScore.toString()
                    color: "white"
                    font.pixelSize: 24
                    font.weight: Font.Bold
                    Layout.alignment: Qt.AlignHCenter
                }
                Row {
                    Layout.alignment: Qt.AlignHCenter
                    spacing: 4
                    Repeater {
                        model: 5
                        Rectangle { width: 6; height: 6; radius: 3; color: "white" }
                    }
                }
                Item { height: 10; width: 1 }
                Text {
                    text: "TAP TO PLAY"
                    color: "#aaaaaa"
                    font.pixelSize: 11
                    font.letterSpacing: 1
                    Layout.alignment: Qt.AlignHCenter
                }
            }

            // 3. POST-GAME / RESULT SCREEN (Visible at state 3)
            ColumnLayout {
                anchors.centerIn: parent
                spacing: 5
                visible: root.gameState === 3

                Text {
                    text: root.score.toString()
                    color: "white"
                    font.pixelSize: 36 // Big font for score
                    font.weight: Font.Bold
                    Layout.alignment: Qt.AlignHCenter
                }

                Text {
                    text: "Your Score"
                    color: "#aaaaaa" // Grayish text
                    font.pixelSize: 14
                    Layout.alignment: Qt.AlignHCenter
                }

                Item { height: 10; width: 1 }

                Text {
                    text: "Tap to try again"
                    color: "#555555"
                    font.pixelSize: 10
                    Layout.alignment: Qt.AlignHCenter
                    opacity: 0.7
                }
            }

            // 4. PAUSED SCREEN (Visible at state 4)
            ColumnLayout {
                anchors.centerIn: parent
                visible: root.gameState === 4
                z: 50

                Text {
                    text: "PAUSED"
                    color: "white"
                    font.pixelSize: 24
                    font.weight: Font.Bold
                    Layout.alignment: Qt.AlignHCenter
                    style: Text.Outline
                    styleColor: root.bgColor
                }
                Text {
                    text: "Tap to Resume"
                    color: "#cccccc"
                    font.pixelSize: 12
                    Layout.alignment: Qt.AlignHCenter
                    style: Text.Outline
                    styleColor: root.bgColor
                }
            }

            // GLOBAL INPUT HANDLER
            MouseArea {
                anchors.fill: parent
                cursorShape: Qt.PointingHandCursor
                // Enable clicking in Menu(0), Result(3), or Paused(4)
                enabled: root.gameState === 0 || root.gameState === 3 || root.gameState === 4
                onClicked: {
                    if (root.gameState === 4) {
                        // RESUME GAME
                        root.gameState = 1
                        gameTimer.start()
                        gameInput.forceActiveFocus()
                    } else if (root.gameState === 3) {
                        // RESTART from Result
                        resetTimer.stop()
                        root.startGame()
                        gameInput.forceActiveFocus()
                    } else {
                        // START from Menu
                        root.startGame()
                        gameInput.forceActiveFocus()
                    }
                }
            }

            // Keyboard Handling (Always active but only processes keys in specific states)
            FocusScope {
                id: gameInput
                anchors.fill: parent
                focus: true

                // DETECT FOCUS LOSS -> PAUSE
                onActiveFocusChanged: {
                    if (!activeFocus && root.gameState === 1) {
                        root.gameState = 4 // Switch to Paused
                        gameTimer.stop()
                    }
                }

                Keys.onPressed: (event) => {
                    // 1. Resume if Paused (State 4)
                    if (root.gameState === 4) {
                        root.gameState = 1
                        gameTimer.start()
                        return
                    }

                    // 2. Menu or Result Navigation
                    if (root.gameState === 0 || root.gameState === 3) {
                        if (event.key === Qt.Key_Space || event.key === Qt.Key_Enter || event.key === Qt.Key_Up) {
                            if (root.gameState === 3) {
                                resetTimer.stop()
                                root.startGame()
                            } else {
                                root.startGame()
                            }
                        }
                        return
                    }

                    // 3. Playing Controls
                    if (root.gameState === 1) {
                        switch (event.key) {
                            case Qt.Key_Right: if (root.direction !== 2) root.nextDirection = 0; break;
                            case Qt.Key_Down:  if (root.direction !== 3) root.nextDirection = 1; break;
                            case Qt.Key_Left:  if (root.direction !== 0) root.nextDirection = 2; break;
                            case Qt.Key_Up:    if (root.direction !== 1) root.nextDirection = 3; break;
                        }
                    }
                }
            }
        }
    }
}
