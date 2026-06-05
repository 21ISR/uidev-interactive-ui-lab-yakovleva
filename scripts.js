const popup = document.querySelector('.popup-overlay')
const openBtn = document.querySelector('#show-popup')
const closeBtn = document.querySelector('.popup-close')

openBtn.addEventListener('click', () => {
    popup.classList.add('show')
})
closeBtn.addEventListener('click', () => {
    popup.classList.remove('show')
})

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