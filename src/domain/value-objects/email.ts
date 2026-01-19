export class Email {
    private email: string;

    constructor(email: string) {
        this.email = email;
        this.validate();
    }

    validate() {
        if (!this.email || this.email.trim().length === 0) {
            throw new Error("Email cannot be empty");
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(this.email)) {
            throw new Error("Invalid email format, format must be email@domain.com");
        }
    }

    toString() {
        return this.email;
    }
}