export class Serial {
    private _value: string;

    constructor(value: string) {
        this._value = value;
        this.validate();
    }

    validate() {
        if (!this._value || this._value.trim().length < 4) {
            throw new Error("Serial cannot be empty and must be at least 4 characters long");
        }
    }

    toString(): string {
        return this._value;
    }
}