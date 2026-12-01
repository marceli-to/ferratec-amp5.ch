export function contactForm() {
  return {
    sending: false,
    sent: false,
    failed: false,
    errors: {},

    async submit() {
      if (this.sending) return;
      this.sending = true;
      this.failed = false;
      this.errors = {};

      try {
        const response = await fetch(this.$el.action, {
          method: 'POST',
          body: new FormData(this.$el),
          headers: {
            Accept: 'application/json',
            'X-Requested-With': 'XMLHttpRequest',
          },
        });

        if (response.status === 400 || response.status === 422) {
          const data = await response.json();
          const fields = data.error ?? (Array.isArray(data.errors) ? {} : data.errors) ?? {};
          this.errors = Object.fromEntries(Object.keys(fields).map((key) => [key, true]));
          this.$nextTick(() => this.$el.querySelector('[aria-invalid="true"]')?.focus());
          return;
        }

        if (!response.ok) throw new Error(response.statusText);

        this.sent = true;
        this.$el.reset();
      } catch {
        this.failed = true;
      } finally {
        this.sending = false;
        // Turnstile tokens are single-use, so every attempt needs a fresh one.
        if (this.$refs.turnstile && window.turnstile) window.turnstile.reset(this.$refs.turnstile);
      }
    },
  };
}
