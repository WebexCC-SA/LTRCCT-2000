function loadSlido() {
    var attendee = (sessionStorage.getItem("attendee") || "").trim()
    if (!attendee) return
    Array.from(document.getElementsByClassName("slido-mission-question")).forEach(function (box) {
        var base = box.getAttribute("data-slido-src")
        var frame = box.querySelector("iframe")
        if (!base || !frame) return
        var next = base + (base.indexOf("?") === -1 ? "?" : "&") + "user_name=" + encodeURIComponent(attendee)
        if (frame.getAttribute("data-slido-applied") === next) return
        frame.setAttribute("src", next)
        frame.setAttribute("data-slido-applied", next)
    })
}
function loadem() {
    Object.keys(sessionStorage).forEach(key => { Array.from(document.getElementsByClassName(key)).forEach((index) => { index.innerHTML = sessionStorage.getItem(key) }) });

    [].forEach.call(document.getElementsByTagName("copy"), function (el) {
        el.addEventListener("click", function (event) {
            if (event.target.tagName == "COPY") { navigator.clipboard.writeText(event.target.innerText) }
            if (event.target.tagName == "W") { navigator.clipboard.writeText(event.target.parentNode.innerText) }
        })
    })
    loadSlido()
} loadem()
if (typeof document$ !== "undefined") { document$.subscribe(loadSlido) }
function setValues() {
    document.querySelector("#info").querySelectorAll("input").forEach((input) => { sessionStorage.setItem(input.name, input.value) });
    event.preventDefault()
    loadem()
}