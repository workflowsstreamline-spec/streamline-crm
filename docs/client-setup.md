# Setting up Streamline CRM for a new client

One client = one Supabase project + one Vercel deployment + one WhatsApp
number. Budget about half a day, most of it waiting on Meta.

Collect before you start (ask the client):

- The business's legal name and website.
- Admin access to their **Meta Business Manager** (business.facebook.com).
- A phone number for WhatsApp that is **not** in use on the WhatsApp phone
  app. If it is, they must delete that WhatsApp account first.
- The subdomain they want, e.g. `crm.clientname.com`, and who controls
  their DNS.

Work through the four parts in order. Each step is one action.

---

## Part 1: Supabase (the client's database)

1. Open https://supabase.com/dashboard and sign in.
2. Click **New project**.
3. Name it `streamline-crm-<client>`. Pick region **Mumbai (ap-south-1)**.
   Click **Generate a password**, save it in the client's entry in your
   password manager, then click **Create new project**.
   *A "Setting up project" screen shows for about two minutes.*
4. In the left sidebar click **Project Settings** (gear icon), then **API**.
5. Copy three values into the client's password-manager entry:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role** key (click **Reveal**) → `SUPABASE_SERVICE_ROLE_KEY`.
     Treat this one like a password.
6. Load the database tables. In PowerShell, inside this repo folder, run
   these one at a time:

   ```powershell
   npx supabase login
   ```

   ```powershell
   npx supabase link --project-ref <the id at the start of the Project URL>
   ```

   ```powershell
   npx supabase db push
   ```

   *It lists every file in `supabase/migrations/` and asks to confirm. Type
   `Y`. It ends with "Finished supabase db push."*

   **Most likely to go wrong:** `link` asks for a database password. That is
   the one from step 3, not your Supabase login.

7. Back in the dashboard: **Authentication** → **URL Configuration**.
   - **Site URL**: `https://crm.clientname.com`
   - **Redirect URLs**: click **Add URL**, enter `https://crm.clientname.com/**`
   - Click **Save**. Without this, password-reset emails send people to
     `localhost`. Details: [auth-emails.md](./auth-emails.md).

## Part 2: Vercel (where the app runs)

1. Open https://vercel.com/new signed in as Streamline.
2. Under **Import Git Repository**, pick `workflowsstreamline-spec/streamline-crm`.
3. **Project Name**: `crm-<client>`.
4. Open **Environment Variables** and add each of these:

   | Name | Value |
   |---|---|
   | `NEXT_PUBLIC_SUPABASE_URL` | from Part 1 step 5 |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | from Part 1 step 5 |
   | `SUPABASE_SERVICE_ROLE_KEY` | from Part 1 step 5 |
   | `ENCRYPTION_KEY` | a new one per client, command below |
   | `META_APP_SECRET` | `pending` for now; real value in Part 3 |
   | `NEXT_PUBLIC_SITE_URL` | `https://crm.clientname.com`. **Always set this**: team-invite links use it, and without it they can fall back to the upstream project's website |
   | `NEXT_PUBLIC_APP_LOCALE` | `en` |

   Generate the encryption key (copy the 64-character output):

   ```powershell
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

   Save it in the password manager. If it is lost or changed, the client's
   WhatsApp connection has to be set up again.
5. Click **Deploy**. *About three minutes; it ends on a "Congratulations" screen.*
6. Project → **Settings** → **Domains** → type `crm.clientname.com` → **Add**.
   Vercel shows a CNAME record. Send that record to whoever controls the
   client's DNS. *The domain turns green once DNS updates (minutes to hours).*
7. Open `https://crm.clientname.com/signup` and create the **owner account
   with the client's email**, not ours. They then invite us as an admin from
   **Settings → Team**, so the client owns their account and data.

## Part 3: WhatsApp Business API (Meta)

Official API only. Never use WhatsApp Web automation: it gets numbers banned.

1. Open https://developers.facebook.com/apps → **Create app**.
2. Use case: **Other** → **Next** → type **Business** → **Next**.
3. Name it `<Client> CRM`, choose the client's Business Manager, **Create app**.
4. On the app dashboard find **WhatsApp** → **Set up**.
5. Left sidebar: **WhatsApp** → **API Setup** → **Add phone number**. Enter
   the client's number and display name, verify with the SMS code.
   **Most likely to go wrong:** Meta rejects display names that don't match
   the business's website. Use the exact name shown on their site.
6. Left sidebar: **App settings** → **Basic** → **Show** next to **App
   secret**. Copy it.
7. Vercel: project → **Settings** → **Environment Variables** → edit
   `META_APP_SECRET` → paste → **Save**. Then **Deployments** → top
   deployment → **⋯** → **Redeploy**.
8. Make a permanent token: Business Manager → **Business settings** →
   **Users** → **System users** → **Add** (role **Admin**) → **Generate new
   token** → pick the app → tick `whatsapp_business_messaging` and
   `whatsapp_business_management` → **Generate**. Copy the token.
9. In the CRM: **Settings** → **WhatsApp**. Fill in:
   - **Phone Number ID** and **WhatsApp Business Account ID**: both on Meta's
     **API Setup** page (the numeric IDs, not the phone number).
   - **Permanent Access Token**: from step 8.
   - **Webhook Verify Token**: make one up, any long random string.
     Copy it; Meta needs the same value.

   Click **Save Configuration**. Copy the **Webhook Callback URL** shown there.
10. Meta → **WhatsApp** → **Configuration** → **Webhook** → **Edit**. Paste the
    Callback URL and your Verify Token → **Verify and save**. Then
    **Manage** next to webhook fields → subscribe to **messages**.
11. Send a WhatsApp message from your own phone to the client's number.
    *It appears in the CRM Inbox within a few seconds.*

If any step errors, [whatsapp-connection-troubleshooting.md](./whatsapp-connection-troubleshooting.md)
explains each message and what to do.

## Part 4: Hand over

1. Create their first message templates under **Settings → Templates**
   (Meta takes minutes to a day to approve them).
2. Set up the pipeline stages and the automations they asked for.
3. Have them invite their staff from **Settings → Team**.
4. Only if they use automation **Wait** steps: set `AUTOMATION_CRON_SECRET`
   and a scheduled pinger (see `.env.example`).
5. Record in the client's file: Supabase project, Vercel project, domain,
   Meta app, where each secret is stored, and the go-live date.

## Shipping updates to every client

Every client deployment builds from `main` of this repo, so a push to `main`
redeploys all of them at once. Test on a staging client before merging.
New database migrations must also be pushed to each client's Supabase
(`npx supabase link` then `npx supabase db push`, per project).
