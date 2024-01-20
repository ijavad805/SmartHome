interface IStep {
    value: number;
    replaceIcon: string;
    color?: string;
}

export class Device {
    withValue: boolean = false;
    withTurnOffOnButton: boolean = true;
    private steps: IStep[] = [];
    activeIcon: string = "";
    disableIcon: string = "";
    activeColor: string = "";
    name: string = "without name";

    addStep(value: number, replaceIcon: string) {
        if (value >= 0 && value <= 100) {
            if (this.steps.findIndex(i => i.value === value) === -1) {
                this.steps.push({ value, replaceIcon });
            } else {
                throw new Error(`this value ${value} already have replacement!`);
            }
        } else {
            throw new Error("the value should be place between 0 and 100");
        }
    }

    getIcon(active: boolean, value?: number) {

        if (active) {
            if (value !== undefined && this.steps.length > 0) {
                const icon = [...this.steps].reverse().find(i => i.value <= value)?.replaceIcon;
                if (icon) return icon;
            }

            return this.activeIcon;
        }

        return this.disableIcon;
    }

    getColor(value?: number) {
        if (value !== undefined && this.steps.length > 0) {
            const icon = this.steps.find(i => i.value <= value)?.color;
            if (icon) return icon;
        }

        return this.activeColor;
    }
}
