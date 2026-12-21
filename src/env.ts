import { defineEnvVars } from '@sveltejs/kit/env';

// Demo-only geocoder proxy settings; both optional (the route 503s without the key).
export const variables = defineEnvVars({
	GEOCODER_URL: { schema: (input) => input },
	GEOCODER_INTERNAL_KEY: { schema: (input) => input }
});
