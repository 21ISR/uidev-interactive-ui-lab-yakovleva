const popup = document.querySelector('.popup-overlay')
const openBtn = document.querySelector('#show-popup')
const closeBtn = document.querySelector('.popup-close')

//попап
openBtn.addEventListener('click', () => {
    popup.classList.add('show')
})
closeBtn.addEventListener('click', () => {
    popup.classList.remove('show')
})

//играем на аккордионе
const headers = document.querySelectorAll('.accordion-header')
headers.forEach((header) => {
    header.addEventListener('click', () => {
        const content = header.nextElementSibling
        const isOpen = header.classList.contains('active')
        if (isOpen) {
            content.style.maxHeight = null
        } else {
            content.style.maxHeight = content.scrollHeight + 'px'
        }
        header.classList.toggle('active')
    })
})

//таб
const buttons = document.querySelectorAll('.tab-btn')
const tabContents = document.querySelectorAll('.tab-content')
buttons.forEach((button) => {
    button.addEventListener('click', () => {
        const tabId = button.getAttribute('data-tab')
        const targetContent = document.getElementById(tabId)
        tabContents.forEach((el) => el.classList.remove('active'))
        targetContent.classList.add('active')
        button.classList.add('active')
    })
})

//tooltip надо наверное
const tooltips = document.querySelectorAll('.tooltip')
tooltips.forEach((tooltip) => {
    tooltip.addEventListener('mouseenter', () => {
        const text = tooltip.querySelector('.tooltip-text')
        text.style.visibility = 'visible' // или 'inline-block'
        text.style.opacity = 1
    })
    tooltip.addEventListener('mouseleave', () => {
        const text = tooltip.querySelector('.tooltip-text')
        text.style.display = 'hidden'
        text.style.opacity = 0
    })
})

//слайдер наверное надо
const slides = document.querySelectorAll('.slide').length
const slider = document.querySelector('.slider')
const sliderBtn = document.querySelectorAll('.slider-arrow')
const dots = document.querySelectorAll('.slider-dot')
let currentSlide = 0

function changeSlide(index) {
    if (currentSlide === -1) {currentSlide = 2}
    slider.style.transform = `translateX(-${slider.clientWidth * currentSlide}px)`
    dots.forEach((el) => el.classList.remove('active'))
    dots[currentSlide].classList.add('active')
}
sliderBtn.forEach((button) => {
    button.addEventListener('click', () => {
        const buttId = Number(button.getAttribute('data-index'))
        currentSlide = (currentSlide + buttId) % slides
        changeSlide()
    })
})

dots.forEach((dot) => {
    dot.addEventListener('click', () => {
        const dotId = Number(dot.getAttribute('data-dot'))
        currentSlide = dotId
        changeSlide()
    })
})