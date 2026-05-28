// class Header {
//   selectors = {
//     root: '[data-js-header]',
//     overlay: '[data-js-header-overlay]',
//     burgerButton: '[data-js-header-burger-button]',
//   }

//   stateClasses = {
//     isActive: 'is-active',
//     isLock: 'is-lock',
//   }

//   constructor() {
//     this.rootElement = document.querySelector(this.selectors.root)
//     if (!this.rootElement) return
//     this.overlayElement = this.rootElement.querySelector(this.selectors.overlay)
//     this.burgerButtonElement = this.rootElement.querySelector(this.selectors.burgerButton)
//     this.bindEvents()
//   }

//   onBurgerButtonClick = () => {
//     const isOpen = this.overlayElement.classList.contains(this.stateClasses.isActive)
//     if (isOpen) {
//       this.closeMenu()
//     } else {
//       this.openMenu()
//     }
//   }

//   openMenu() {
//     this.overlayElement.classList.add(this.stateClasses.isActive)
//     this.burgerButtonElement.classList.add(this.stateClasses.isActive)
//     document.documentElement.classList.add(this.stateClasses.isLock)
//     document.addEventListener('keydown', this.onEscapeKey)
//     document.addEventListener('click', this.onOutsideClick)
//   }

//   closeMenu = () => {
//     this.overlayElement.classList.remove(this.stateClasses.isActive)
//     this.burgerButtonElement.classList.remove(this.stateClasses.isActive)
//     document.documentElement.classList.remove(this.stateClasses.isLock)
//     document.removeEventListener('keydown', this.onEscapeKey)
//     document.removeEventListener('click', this.onOutsideClick)
//   }

//   onEscapeKey = e => {
//     if (e.key === 'Escape') this.closeMenu()
//   }

//   onOutsideClick = e => {
//     if (!this.overlayElement.contains(e.target) && !this.burgerButtonElement.contains(e.target)) {
//       this.closeMenu()
//     }
//   }

//   bindEvents() {
//     this.burgerButtonElement.addEventListener('click', this.onBurgerButtonClick)
//   }
// }

// export default Header

class Header {
  selectors = {
    root: '[data-js-header]',
    overlay: '[data-js-header-overlay]',
    burgerButton: '[data-js-header-burger-button]',
  }

  stateClasses = {
    isActive: 'is-active',
    isLock: 'is-lock',
  }

  constructor() {
    this.rootElement = document.querySelector(this.selectors.root)
    this.overlayElement = this.rootElement.querySelector(this.selectors.overlay)
    this.burgerButtonElement = this.rootElement.querySelector(this.selectors.burgerButton)
    this.bindEvents()
  }

  onBurgerButtonClick = () => {
    this.overlayElement.classList.toggle(this.stateClasses.isActive)
    this.burgerButtonElement.classList.toggle(this.stateClasses.isActive)
    document.documentElement.classList.toggle(this.stateClasses.isLock)
  }

  bindEvents() {
    this.burgerButtonElement.addEventListener('click', this.onBurgerButtonClick)
  }
}

export default Header
