const nav = document.querySelector('.nav')
const navBurger = document.querySelector('.nav__burger')
const navLinks = document.querySelectorAll('.nav__link')

navBurger.addEventListener('click', () => {
	nav.classList.toggle('show')
})

navLinks.forEach(link =>
	link.addEventListener('click', () => {
		nav.classList.remove('show')
	})
)
