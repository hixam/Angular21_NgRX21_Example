import { AbstractControl, ValidationErrors } from "@angular/forms";

export function FormValidator(control: AbstractControl): ValidationErrors | null {
    if (control.value !== "hicham") {
        return null;
    }
    return { valid: false };
}