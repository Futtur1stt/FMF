// export default class SliderControls {
//   constructor(listSelector, prevSelector, nextSelector) {
//     this.list = document.querySelector(listSelector)
//     this.prevBtn = document.querySelector(prevSelector)
//     this.nextBtn = document.querySelector(nextSelector)
//     if (!this.list || !this.prevBtn || !this.nextBtn) return
//     this.init()
//   }

//   init() {
//     // Получаем все видимые карточки (не скрытые классом hidden-mobile)
//     this.items = Array.from(this.list.querySelectorAll('.advantages__item')).filter(
//       item => item.offsetParent !== null
//     )
//     if (this.items.length === 0) return

//     this.prevBtn.addEventListener('click', () => this.scrollPrev())
//     this.nextBtn.addEventListener('click', () => this.scrollNext())
//     this.updateButtonsState()

//     // При прокрутке обновляем состояние кнопок
//     this.list.addEventListener('scroll', () => this.updateButtonsState())
//     window.addEventListener('resize', () => this.updateButtonsState())
//   }

//   // Возвращает текущий активный элемент (который ближе всего к левому краю контейнера)
//   getCurrentIndex() {
//     const containerRect = this.list.getBoundingClientRect()
//     let closestIndex = 0
//     let minDistance = Infinity

//     this.items.forEach((item, index) => {
//       const rect = item.getBoundingClientRect()
//       const distance = Math.abs(rect.left - containerRect.left)
//       if (distance < minDistance) {
//         minDistance = distance
//         closestIndex = index
//       }
//     })
//     return closestIndex
//   }

//   scrollPrev() {
//     const currentIndex = this.getCurrentIndex()
//     if (currentIndex > 0) {
//       this.items[currentIndex - 1].scrollIntoView({
//         behavior: 'smooth',
//         block: 'nearest',
//         inline: 'start',
//       })
//     }
//   }

//   scrollNext() {
//     const currentIndex = this.getCurrentIndex()
//     if (currentIndex < this.items.length - 1) {
//       this.items[currentIndex + 1].scrollIntoView({
//         behavior: 'smooth',
//         block: 'nearest',
//         inline: 'start',
//       })
//     }
//   }

//   updateButtonsState() {
//     const currentIndex = this.getCurrentIndex()
//     this.prevBtn.disabled = currentIndex === 0
//     this.nextBtn.disabled = currentIndex === this.items.length - 1
//     this.prevBtn.style.opacity = currentIndex === 0 ? '0.5' : '1'
//     this.nextBtn.style.opacity = currentIndex === this.items.length - 1 ? '0.5' : '1'
//   }
// }

export default class SliderControls {
  constructor(listSelector, prevSelector, nextSelector) {
    this.list = document.querySelector(listSelector)
    this.prevBtn = document.querySelector(prevSelector)
    this.nextBtn = document.querySelector(nextSelector)
    if (!this.list || !this.prevBtn || !this.nextBtn) return
    this.items = Array.from(this.list.querySelectorAll('.advantages__item')).filter(
      item => item.offsetParent !== null
    )
    if (this.items.length === 0) return
    this.init()
  }

  init() {
    this.prevBtn.addEventListener('click', () => this.scrollPrev())
    this.nextBtn.addEventListener('click', () => this.scrollNext())
    this.list.addEventListener('scroll', () => this.updateButtonsState())
    this.updateButtonsState()
    window.addEventListener('resize', () => this.updateButtonsState())
  }

  getCurrentIndex() {
    const containerRect = this.list.getBoundingClientRect()
    const containerScrollLeft = this.list.scrollLeft
    const containerPaddingLeft = parseFloat(getComputedStyle(this.list).paddingLeft) || 0
    let closestIndex = 0
    let minDistance = Infinity

    this.items.forEach((item, index) => {
      const itemRect = item.getBoundingClientRect()
      // Расстояние от левого края контейнера (с учётом padding) до левого края элемента
      const distance = Math.abs(itemRect.left - containerRect.left - containerPaddingLeft)
      if (distance < minDistance) {
        minDistance = distance
        closestIndex = index
      }
    })
    return closestIndex
  }

  scrollToItem(index) {
    const target = this.items[index]
    if (!target) return
    const containerRect = this.list.getBoundingClientRect()
    const targetRect = target.getBoundingClientRect()
    const containerPaddingLeft = parseFloat(getComputedStyle(this.list).paddingLeft) || 0
    // Вычисляем смещение: позиция элемента относительно левого края контейнера (учитываем текущую прокрутку)
    const offset =
      targetRect.left - containerRect.left + this.list.scrollLeft - containerPaddingLeft
    this.list.scrollTo({
      left: offset,
      behavior: 'smooth',
    })
  }

  scrollPrev() {
    const currentIndex = this.getCurrentIndex()
    if (currentIndex > 0) {
      this.scrollToItem(currentIndex - 1)
    }
  }

  scrollNext() {
    const currentIndex = this.getCurrentIndex()
    if (currentIndex < this.items.length - 1) {
      this.scrollToItem(currentIndex + 1)
    }
  }

  updateButtonsState() {
    const currentIndex = this.getCurrentIndex()
    this.prevBtn.disabled = currentIndex === 0
    this.nextBtn.disabled = currentIndex === this.items.length - 1
    this.prevBtn.style.opacity = currentIndex === 0 ? '0.5' : '1'
    this.nextBtn.style.opacity = currentIndex === this.items.length - 1 ? '0.5' : '1'
  }
}
