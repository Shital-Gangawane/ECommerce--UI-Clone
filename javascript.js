let slideBtnLeft = document.getElementById("slide-btn-left")
let slideBtnRight = document.getElementById("slide-btn-right")
let imgItem = document.querySelectorAll(".image-item")

let startslider = 0
let endslider = (imgItem.length - 1) * 100 //700

function updateSlider() {
    imgItem.forEach(element => {
        element.style.transform = `translateX(${startslider}%)`
    })
}

function moveLeft() {
    if (startslider < 0) {
        startslider += 100
    } else {
        startslider = -endslider
    }
    updateSlider()
}

function moveRight() {
    if (startslider > -endslider) {
        startslider -= 100
    } else {
        startslider = 0
    }
    updateSlider()
}

if (slideBtnLeft && slideBtnRight) {
    slideBtnLeft.addEventListener("click", moveLeft)
    slideBtnRight.addEventListener("click", moveRight)
}

let autoScrollInterval = setInterval(moveRight, 4000)

const imageContainer = document.querySelector('.image-container')
if (imageContainer) {
    imageContainer.addEventListener('mouseenter', () => clearInterval(autoScrollInterval))
    imageContainer.addEventListener('mouseleave', () => {
        autoScrollInterval = setInterval(moveRight, 4000)
    })
}


/***** sidebar navigation  */
const sidebarNavigationEl = document.getElementById("sidebar-container-navigation-id")
const sidebarOpenNavigationEl = document.getElementById("open-nav-sidebar")
const sidebarCloseNavigationEl = document.getElementById("sidebar-navigation-close")

if (sidebarNavigationEl && sidebarOpenNavigationEl) {
    sidebarOpenNavigationEl.addEventListener("click", () => {
        sidebarNavigationEl.classList.toggle("slidebar-show")
    })
}

if (sidebarNavigationEl && sidebarCloseNavigationEl) {
    sidebarCloseNavigationEl.addEventListener("click", () => {
        sidebarNavigationEl.classList.toggle("slidebar-show")
    })
}


//Today’s Deals

const leftbtn = document.querySelector("l-btn");
const rightbtn = document.querySelector("r-btn");

if (rightbtn) {
    rightbtn.addEventListener('click', function (event) {
        console.log('do0ne');
        const conent = document.querySelector('.product-slide');
    })
}