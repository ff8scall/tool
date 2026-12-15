// Run by hand AFTER a deployment is live: npm run indexnow
// Submits only pages whose <lastmod> is within the last 7 days (--all sends everything).
const BASE_URL = process.env.VITE_BASE_URL || 'https://tool.lego-sia.com';
const ENGINE_KEYS = {
    'api.indexnow.org': 'bbd0d9a6843c450eb3e9d811a0fd504a',
    'searchadvisor.naver.com': '6687659b44b1f1d304f1068df35daec0'
};

const ENDPOINTS = [
    'https://api.indexnow.org/IndexNow',
    'https://searchadvisor.naver.com/indexnow'
];

async function submitToIndexNow() {
    console.log('Starting IndexNow submission...');

    const sitemap = await fetch(`${BASE_URL}/sitemap.xml`);
    if (!sitemap.ok) {
        console.error(`Error: ${BASE_URL}/sitemap.xml returned ${sitemap.status}`);
        process.exit(1);
    }
    const since = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
    const sendAll = process.argv.includes('--all');
    const urlList = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>[\s\S]*?<lastmod>([^<]+)<\/lastmod>/g)]
        .filter(([, , lastmod]) => sendAll || lastmod >= since)
        .map(([, loc]) => loc);

    if (urlList.length === 0) {
        console.log('Nothing changed recently, nothing to submit.');
        return;
    }

    console.log(`Found ${urlList.length} URLs to submit.`);

    const HOST = new URL(BASE_URL).hostname;

    for (const endpoint of ENDPOINTS) {
        const engineName = new URL(endpoint).hostname;
        const apiKey = ENGINE_KEYS[engineName];
        
        console.log(`\nSubmitting to ${engineName}...`);

        const data = {
            host: HOST,
            key: apiKey,
            keyLocation: `${BASE_URL}/${apiKey}.txt`,
            urlList: urlList
        };

        try {
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json; charset=utf-8'
                },
                body: JSON.stringify(data)
            });

            if (response.ok || response.status === 202) {
                console.log(`[${engineName}] Successfully submitted URLs!`);
                console.log(`Status: ${response.status} ${response.statusText}`);
            } else {
                console.error(`[${engineName}] Failed to submit URLs.`);
                console.error(`Status: ${response.status} ${response.statusText}`);
                const errorText = await response.text();
                console.error('Response:', errorText);
            }
        } catch (error) {
            console.error(`[${engineName}] Error during submission:`, error.message);
        }
    }
    
    console.log(`\n================================================`);
    console.log(`IndexNow Submission Process Completed.`);
    console.log(`Total Engines: ${ENDPOINTS.length}`);
    console.log(`Total URLs: ${urlList.length}`);
    console.log(`Timestamp: ${new Date().toISOString()}`);
    console.log(`================================================\n`);
}

submitToIndexNow();
