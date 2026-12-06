// Small custom elements keep the page structure close to the supplied Santa Tracker shell.
class SantaChrome extends HTMLElement {
  connectedCallback() {
    if (this.dataset.ready) return;
    this.dataset.ready = "true";
    this.innerHTML = `<div class="chrome-brand"><slot name="brand"></slot></div><div class="chrome-actions"><slot name="menu"></slot></div>`;
  }
}
class SantaInterlude extends HTMLElement {
  connectedCallback() {
    // The dialog content is authored in index.html so it remains accessible without a framework.
  }
}
customElements.define("santa-chrome", SantaChrome);
customElements.define("santa-interlude", SantaInterlude);
