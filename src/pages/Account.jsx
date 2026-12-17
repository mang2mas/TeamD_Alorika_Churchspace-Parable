import { Link } from 'react-router-dom'
import ComingSoon, { demoBtn, demoField } from '../components/ComingSoon.jsx'

const Field = ({ label, value }) => <label className="text-sm block">{label}<input className={`${demoField} mt-1`} placeholder={value} readOnly /></label>

export function Login() {
  return (
    <ComingSoon title="Log in" status="Accounts coming soon" blurb="For now Parable runs in demo mode: you can browse and try posting, but nothing is saved after you refresh.">
      <div className="max-w-sm mx-auto flex flex-col gap-3">
        <Field label="Email" value="you@example.com" /><Field label="Password" value="••••••••" />
        <button className={demoBtn}>Log in</button>
        <p className="text-xs text-sage text-center">New here? <Link to="/signup" className="underline">See how sign-up will work</Link></p>
      </div>
    </ComingSoon>
  )
}

export function Signup() {
  return (
    <ComingSoon title="Join Parable" status="Accounts coming soon" blurb="Sign-up will need your church's invite code. Members under 18 need a parent or guardian to agree first.">
      <div className="max-w-sm mx-auto flex flex-col gap-3">
        <Field label="Display name" value="Sample name" /><Field label="Email" value="you@example.com" /><Field label="Birth year" value="2009" />
        <Field label="Church" value="Choose your church" /><Field label="Church invite code" value="From your youth leader" />
        <label className="text-sm flex gap-2 items-start"><input type="checkbox" className="mt-1" /> A parent or guardian has read the Terms and Privacy Notice and agrees to my joining.</label>
        <button className={demoBtn}>Create account</button>
      </div>
    </ComingSoon>
  )
}

export function Profile() {
  return (
    <ComingSoon title="Your profile" status="Accounts coming soon" blurb="Edit your name and church, get a copy of your data, or delete your account here.">
      <div className="max-w-sm mx-auto flex flex-col gap-3">
        <Field label="Display name" value="Sample name" /><Field label="Church" value="Sample Church A" />
        <div className="flex gap-2 flex-wrap"><button className={demoBtn}>Save</button><button className={demoBtn}>Download my data</button><button className={demoBtn}>Delete account</button></div>
      </div>
    </ComingSoon>
  )
}
