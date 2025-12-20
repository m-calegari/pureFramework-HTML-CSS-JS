class MyHeader extends HTMLElement {
    async connectedCallback() {
        const res = await fetch("./components/header/header.html");
        this.innerHTML = await res.text();
    }
}
customElements.define("my-header", MyHeader);
