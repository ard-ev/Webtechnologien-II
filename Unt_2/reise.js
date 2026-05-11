export class Reise { 
    constructor(kennzeichen, fahrer, mitfahrer) {
        this.kennzeichen = kennzeichen;
        this.fahrer = fahrer;
        this.mitfahrer = mitfahrer;
        this.anzahlSitzplätzeBus = () => {
            return mitfahrer.length;
        }
    }

    anzahlSitzplätzeBus() { 
        return this.mitfahrer.length;
    }
}
