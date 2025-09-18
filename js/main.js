const tabItem = document.querySelectorAll('.tabs__btn-item');
const tabItemCard = document.querySelectorAll('.card__link-main');
const catalogContent = document.querySelectorAll('.catalog__content-item');

tabItem.forEach(function (element) {
    element.addEventListener('click', open);
})
function open(event) {
    const tabTarget = event.currentTarget;
    const button = tabTarget.dataset.button

    tabItem.forEach(function (item) {
        item.classList.remove('tabs__btn-item--active');
    })

    tabTarget.classList.add('tabs__btn-item--active');

    catalogContent.forEach(function (item) {
        item.classList.remove('catalog__content-item--active');
    })

    document.querySelector(`#${button}`).classList.add('catalog__content-item--active');

}

tabItemCard.forEach(function (element) {
    element.addEventListener('click', openCard);
})
function openCard(event) {
    const tabTarget = event.currentTarget;
    const buttonCard = tabTarget.dataset.button
    catalogContent.forEach(function (item) {
        item.classList.remove('catalog__content-item--active');
    })
    document.querySelector(`#${buttonCard}`).classList.add('catalog__content-item--active');
}