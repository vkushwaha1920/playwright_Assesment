class LoginPage {
  constructor(page) {
    this.page = page;
    this.url = 'https://the-internet.herokuapp.com/login';
    this.selectors = {
      username: '#username',
      password: '#password',
      loginButton: 'button[type="submit"]',
      flash: '#flash'
    };
  }

  async goto() {
    await this.page.goto(this.url, { waitUntil: 'domcontentloaded' });
  }

  async login(username, password) {
    await this.page.fill(this.selectors.username, '');
    await this.page.fill(this.selectors.password, '');
    if (username !== '') await this.page.fill(this.selectors.username, username);
    if (password !== '') await this.page.fill(this.selectors.password, password);
    await this.page.click(this.selectors.loginButton);
    await this.page.waitForTimeout(400);
  }

  async getFlashMessage() {
    try {
      const text = await this.page.textContent(this.selectors.flash);
      return text ? text.trim() : '';
    } catch (e) {
      return '';
    }
  }
}

module.exports = LoginPage;
