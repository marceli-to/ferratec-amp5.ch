<?php

namespace App\Listeners;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\ValidationException;
use Statamic\Events\FormSubmitted;
use Throwable;

class VerifyTurnstile
{
    public function handle(FormSubmitted $event): void
    {
        $secret = config('services.turnstile.secret_key');

        // Without keys (e.g. a fresh local setup) the form still works, protected by the honeypot only.
        if (! $secret && ! config('services.turnstile.site_key')) {
            return;
        }

        $token = request()->input('cf-turnstile-response');

        if (! $secret || ! is_string($token) || $token === '' || ! $this->verify($secret, $token)) {
            throw ValidationException::withMessages(['turnstile' => 'Turnstile verification failed.']);
        }
    }

    private function verify(string $secret, string $token): bool
    {
        try {
            $response = Http::asForm()->timeout(5)->post('https://challenges.cloudflare.com/turnstile/v0/siteverify', [
                'secret' => $secret,
                'response' => $token,
                'remoteip' => request()->ip(),
            ]);
        } catch (Throwable $e) {
            Log::warning('Turnstile verification request failed', ['message' => $e->getMessage()]);

            return false;
        }

        if (! $response->json('success')) {
            Log::info('Turnstile rejected a form submission', ['errors' => $response->json('error-codes')]);

            return false;
        }

        return true;
    }
}
