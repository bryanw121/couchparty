// One reminder for the shared TV mix, even when several drivers need the alert.
export class WrongWayAudio {
  private remaining = 0;
  update(active: boolean, delta: number, play: () => boolean) {
    if (!active) { this.remaining = 0; return; }
    this.remaining = Math.max(0, this.remaining - delta);
    if (this.remaining === 0 && play()) this.remaining = 3.5;
  }
}
