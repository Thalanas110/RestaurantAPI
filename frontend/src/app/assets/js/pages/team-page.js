import { BasePublicPage } from "../shared/base-public-page.js";

export class TeamPage extends BasePublicPage {
  async onReady() {
    const target = document.querySelector("[data-team-list]");
    if (!target) {
      return;
    }

    const members = await this.publicApi.getTeamMembers(true);
    if (!Array.isArray(members) || members.length === 0) {
      target.innerHTML = `<div class="empty-state">No team members available yet.</div>`;
      return;
    }

    target.innerHTML = members
      .map(
        (member) => `
          <article class="listing-card card">
            <div class="listing-card__top">
              <p class="kicker">Team member</p>
              <h3>${member.full_name || "Name unavailable"}</h3>
            </div>
            <div class="listing-card__body">
              <div class="pill pill--ok">${member.role_title || "Role unavailable"}</div>
              <p>${member.bio || "Bio unavailable."}</p>
              ${
                member.social_url
                  ? `<a class="btn btn-secondary" href="${member.social_url}" target="_blank" rel="noopener noreferrer">View profile</a>`
                  : ""
              }
            </div>
          </article>
        `
      )
      .join("");
  }
}
