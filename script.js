const resultNum = document.getElementById('js-result-num')
const rollBtn = document.getElementById('js-roll-btn')
const historyBox = document.getElementById('js-history-boxes')
const historyBoxTwo = document.getElementById('js-history-boxes-two')
const totalNum = document.getElementById('js-total-number')
const dieOne = document.getElementById('js-die-one')
const dieTwo = document.getElementById('js-die-two')
const diceToggle = document.getElementById('js-dice-toggle-btn')
const resultCounter = document.getElementById('js-result-counter')
const resultCounterTwo = document.getElementById('js-result-counter-two')
const welcomeSection = document.getElementById('js-welcome-section')
const gameSection = document.getElementById('js-game-section')
const playBtn = document.getElementById('js-play-btn')
const diceCube = document.getElementById('js-dice-cube')
const diceCubeOne = document.getElementById('js-dice-cube-one')
const diceCubeTwo = document.getElementById('js-dice-cube-two')
const diceWrapper = document.getElementById('js-dice-cube-wrapper')
const wrapperTwo = document.getElementById('js-wrapper-two')
const diceWrapperOne = document.getElementById('js-dice-cube-wrapper-one')
const diceWrapperTwo = document.getElementById('js-dice-cube-wrapper-two')

// Sounds
const rollSound = new Audio("assests/sounds/dice-roll.mp3")
const diceBounceSound = new Audio("assests/sounds/dice-bounce.mp3")

let historyCount = 0
let historyCountTwo = 0
let isTwoDiceMode = false
let spinCountX = 0
let spinCountY = 0
let spinCountOneX = 0
let spinCountOneY = 0
let spinCountTwoX = 0
let spinCountTwoY = 0 
let isRolling = false

const diceRotations = {
  1: {
    rotateX: 0,
    rotateY: 0
  },
  2: {
    rotateX: 0,
    rotateY: 180
  },
  3: {
    rotateX: -90,
    rotateY: 0
  },
  4: {
    rotateX: 90,
    rotateY: 0
  },
   5: {
    rotateX: 0,
    rotateY: 90
  },
   6: {
    rotateX: 0,
    rotateY: -90
  },
}

function playSound(sound, volume = 1) {
  sound.pause()
  sound.currentTime = 0
  sound.volume = volume
  sound.play()
}

playBtn.addEventListener("click", () => {
  welcomeSection.classList.add("hide");
  setTimeout(() => {
    welcomeSection.style.display = "none";

    gameSection.style.display = "flex";
  }, 700); 
});

diceToggle.addEventListener('click', () => {
  if(isTwoDiceMode === false) {
    isTwoDiceMode = true
    resultCounterTwo.style.display = 'flex'
    historyBoxTwo.style.display = 'flex'
    resultCounter.style.display = 'none'
    historyBox.style.display = 'none'
    diceWrapper.style.display = 'none'
    wrapperTwo.style.display = 'flex'
    diceToggle.textContent = '🎲'
  } else if(isTwoDiceMode === true) {
    isTwoDiceMode = false
    resultCounterTwo.style.display = 'none'
    historyBoxTwo.style.display = 'none'
    resultCounter.style.display = 'flex'
    historyBox.style.display = 'flex'
    diceWrapper.style.display = 'block'
    wrapperTwo.style.display = 'none'
    diceToggle.textContent = '🎲🎲'
  }
  
})

// Single Die Mode Logic
rollBtn.addEventListener('click', () => {

  if(isTwoDiceMode === false) {
    if(isRolling) {
      return
    }
    isRolling = true
    
   playSound(rollSound, 0.6)

    diceWrapper.classList.remove('dice-falling')
    diceWrapper.classList.remove('dice-impact')

    void diceWrapper.offsetWidth

    diceWrapper.classList.add('dice-falling')

    setTimeout(() => {
      void diceWrapper.offsetWidth;
      diceWrapper.classList.add('dice-impact');
      playSound(rollSound, 0.8)
    }, 580)


    const rollFormula = Math.floor(Math.random() * 6) + 1

    const currentRotation = diceRotations[rollFormula]
    const rotateXValue = currentRotation.rotateX
    const rotateYValue = currentRotation.rotateY

    spinCountX += 1080
    spinCountY += 1080

    const finalRotateX = spinCountX + rotateXValue
    const finalRotateY = spinCountY + rotateYValue

    diceCube.style.transform = `rotateX(${finalRotateX}deg) rotateY(${finalRotateY}deg)`

    historyCount++

    setTimeout(() => {
      resultNum.textContent = rollFormula
      newHistoryItemNum.textContent = rollFormula

      newHistoryItem.appendChild(newHistoryItemNum)

      historyBox.appendChild(newHistoryItem)
      historyBox.scrollLeft = historyBox.scrollWidth
      isRolling = false
    }, 6000)
    

    if(historyCount === 1) {
      historyBox.innerHTML = ""
    }

    const newHistoryItem = document.createElement('div')
    newHistoryItem.classList.add('history-item')
    const oldHistoryItem = document.querySelector('.history-item.active')

    if(oldHistoryItem) {
      oldHistoryItem.classList.remove('active')
    } 
    newHistoryItem.classList.add('active')

    const newHistoryItemNum = document.createElement('span')
    newHistoryItemNum.classList.add('history-number')
    const oldHistoryNum = document.querySelector('.history-number.active')

    if(oldHistoryNum) {
      oldHistoryNum.classList.remove('active')
    }
    newHistoryItemNum.classList.add('active')

  } else if(isTwoDiceMode === true) {
    if(isRolling) {
      return
    }
    isRolling = true

    playSound(diceBounceSound, 0.6)

    const dieOneRoll =  Math.floor(Math.random() * 6) + 1
    const dieTwoRoll =  Math.floor(Math.random() * 6) + 1

    const currentRotationOne = diceRotations[dieOneRoll]
    const currentRotationTwo = diceRotations[dieTwoRoll]

    const rotateOneXValue = currentRotationOne.rotateX
    const rotateOneYValue = currentRotationOne.rotateY
    const rotateTwoXValue = currentRotationTwo.rotateX
    const rotateTwoYValue = currentRotationTwo.rotateY

    spinCountOneX += 1080
    spinCountOneY += 1080
    spinCountTwoX += 1080
    spinCountTwoY += 1080

    const finalRotateOneX = spinCountOneX + rotateOneXValue
    const finalRotateOneY = spinCountOneY + rotateOneYValue
    const finalRotateTwoX = spinCountTwoX + rotateTwoXValue
    const finalRotateTwoY = spinCountTwoY + rotateTwoYValue

    // Start physical movement
    diceWrapperOne.classList.remove('dice-falling')
    diceWrapperTwo.classList.remove('dice-falling')

    void diceWrapperOne.offsetWidth
    void diceWrapperTwo.offsetWidth

    diceWrapperOne.classList.add('dice-falling')
    diceWrapperTwo.classList.add('dice-falling')

    setTimeout(() => {

      diceWrapperOne.classList.remove('dice-impact')

      void diceWrapperOne.offsetWidth

      diceWrapperOne.classList.add('dice-impact')

      playSound(rollSound, 0.6)

    }, 590)


    setTimeout(() => {

      diceWrapperTwo.classList.remove('dice-impact')

      void diceWrapperTwo.offsetWidth

      diceWrapperTwo.classList.add('dice-impact')

      playSound(rollSound, 0.8)


    }, 650)

    diceCubeOne.style.transform = `rotateX(${finalRotateOneX}deg) rotateY(${finalRotateOneY}deg)`
    diceCubeTwo.style.transform = `rotateX(${finalRotateTwoX}deg) rotateY(${finalRotateTwoY}deg)`

    historyCountTwo++

    setTimeout(() => {
      dieOne.textContent = dieOneRoll
      dieTwo.textContent = dieTwoRoll
      totalNum.textContent = dieOneRoll + dieTwoRoll

      historyBoxTwo.appendChild(newHistoryItem)
      historyBoxTwo.scrollLeft = historyBoxTwo.scrollWidth
      isRolling = false
    }, 6000)

    if(historyCountTwo === 1) {
      historyBoxTwo.innerHTML = ""
    }

    const newHistoryItem = document.createElement('div')
    newHistoryItem.classList.add('history-item-two')
    const oldHistoryItem = document.querySelector('.history-item-two.active')

    if(oldHistoryItem) {
      oldHistoryItem.classList.remove('active')
    } 
    newHistoryItem.classList.add('active')

    const newDiceNumbers = document.createElement('div')
    newDiceNumbers.classList.add('history-dice-numbers')

    const historyDieOne = document.createElement('span')
    historyDieOne.classList.add('history-die-one')
    historyDieOne.textContent = dieOneRoll

    const lineEl = document.createElement('span')
    lineEl.classList.add('line-two')

    const historyDieTwo = document.createElement('span')
    historyDieTwo.classList.add('history-die-two')
    historyDieTwo.textContent = dieTwoRoll

    const historyPEl = document.createElement('p')
    historyPEl.textContent = "Total: "
  

    const historyTotal = document.createElement('span')
    historyTotal.classList.add('history-total')
    historyTotal.textContent = dieOneRoll + dieTwoRoll

    newDiceNumbers.appendChild(historyDieOne)
    newDiceNumbers.appendChild(lineEl)
    newDiceNumbers.appendChild(historyDieTwo)
    historyPEl.appendChild(historyTotal)
    newHistoryItem.appendChild(newDiceNumbers)
    newHistoryItem.appendChild(historyPEl)
  }

})