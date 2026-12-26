const figure = document.querySelector("dialog")
const image = figure.querySelector("img")
const title = document.getElementById("figure-title")

for (const link of document.querySelectorAll("[data-figure]")) {
  if (!figure.showModal) break
  link.setAttribute("aria-haspopup", "dialog")
  link.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
    event.preventDefault()
    title.textContent = link.dataset.figure
    image.alt = link.dataset.figure
    image.src = link.href
    figure.showModal()
  })
}

figure.addEventListener("click", event => {
  if (event.target === figure) figure.close()
})
