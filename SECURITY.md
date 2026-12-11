# Security

The portfolio exports static HTML, CSS and JavaScript. The assistant searches bundled public profile data. There are no runtime databases, authentication services or API keys.

The contact form uses browser validation, a honeypot and a request timeout. Provider-side spam controls handle automated submissions. The optional Formspree endpoint is public build configuration. Use the provider dashboard to protect the recipient and monitor delivery. Any future server-side integration must keep secrets outside client bundles and public environment variables.

Report an issue using the email address on the contact page. Include the affected route and expected behavior. Keep personal information and credentials out of public issues.
