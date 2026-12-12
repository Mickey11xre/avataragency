// thriving-intake-remind — once a day, asks the Smart Order Intake function to send
// day-3 reminders (POST /api/intake with X-Intake-Cron). NOT DEPLOYED. Deploy only on
// Michael's go, after INTAKE_CRON_KEY is set in both this Worker and the Pages project.
//   wrangler secret put INTAKE_CRON_KEY      (Michael, at the masked prompt)
//   INTAKE_URL: the site's /api/intake (her domain at launch; a preview URL for tests)
export default {
  async scheduled(event, env, ctx) {
    if (!env.INTAKE_URL || !env.INTAKE_CRON_KEY) { console.log('intake-remind: not configured'); return; }
    const r = await fetch(env.INTAKE_URL, { method: 'POST', headers: { 'X-Intake-Cron': env.INTAKE_CRON_KEY, 'Content-Type': 'application/json' }, body: '{"action":"remind"}' });
    console.log('intake-remind:', r.status, (await r.text()).slice(0, 300));
  }
};
