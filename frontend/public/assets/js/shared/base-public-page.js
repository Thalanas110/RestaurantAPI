export class BasePublicPage {
  constructor({ publicApi, notifier, siteShell }) {
    this.publicApi = publicApi;
    this.notifier = notifier;
    this.siteShell = siteShell;
  }

  async init() {
    await this.siteShell.hydrate();
    await this.onReady();
    this.#activateReveal();
  }

  async onReady() {}

  #activateReveal() {
    const revealTargets = document.querySelectorAll("[data-reveal]");
    revealTargets.forEach((node, index) => {
      node.classList.add("reveal-up");
      node.style.animationDelay = `${index * 75}ms`;
    });
  }
}
