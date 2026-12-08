import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API_BASE_URL from '../../../../apiConfig';

/* ---------- Small inline icons (no extra dependency) ---------- */
const Icon = ({ children }) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {children}
    </svg>
);
const PhoneIcon = () => <Icon><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" /></Icon>;
const KeyIcon = () => <Icon><circle cx="8" cy="15" r="4" /><path d="M10.8 12.2 20 3M16 7l3 3" /></Icon>;
const LockIcon = () => <Icon><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></Icon>;
const EyeIcon = ({ off }) => (
    <Icon>
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" />
        {off && <path d="M3 3l18 18" />}
    </Icon>
);
const ShieldIcon = () => <Icon><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" /><path d="m9 12 2 2 4-4" /></Icon>;
const AlertIcon = () => <Icon><circle cx="12" cy="12" r="9" /><path d="M12 8v5M12 16h.01" /></Icon>;
const CheckIcon = () => <Icon><circle cx="12" cy="12" r="9" /><path d="m8.5 12.5 2.5 2.5 4.5-5" /></Icon>;

const STEPS = ['Mobile', 'Verify', 'New password'];
const RESEND_SECONDS = 30;

const getStrength = (pw) => {
    let score = 0;
    if (pw.length >= 8) score++;
    if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
    if (/\d/.test(pw)) score++;
    if (/[^A-Za-z0-9]/.test(pw)) score++;
    return score; // 0-4
};
const STRENGTH_LABEL = ['Too short', 'Weak', 'Fair', 'Good', 'Strong'];

const ForgotPassword = () => {
    const navigate = useNavigate();

    const [step, setStep] = useState(1);
    const [mobileNo, setMobileNo] = useState('');
    const [otp, setOtp] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState('');
    const [resetToken, setResetToken] = useState('');
    const [cooldown, setCooldown] = useState(0);

    const [isResetting, setIsResetting] = useState(false);
    useEffect(() => {
        if (cooldown <= 0) return undefined;
        const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
        return () => clearTimeout(t);
    }, [cooldown]);

    const showMessage = (msg, type) => {
        setMessage(msg);
        setMessageType(type);
    };

    // STEP 1: SEND OTP
    const handleSendOtp = async (e) => {
        e.preventDefault();

        if (!/^[0-9]{10}$/.test(mobileNo)) {
            showMessage('Please enter a valid 10-digit registered mobile number.', 'error');
            return;
        }

        try {
            setLoading(true);
            setMessage('');

            const response = await fetch(`${API_BASE_URL}/api/application/OTP/send-otp`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ mobileNo })
            });
            const data = await response.json();

            if (response.ok && data.success) {
                setStep(2);
                setCooldown(RESEND_SECONDS);
                showMessage(data.message || 'OTP sent successfully to your registered mobile number.', 'success');
            } else {
                showMessage(data.message || 'Unable to send OTP. Please try again.', 'error');
            }
        } catch (error) {
            console.error('Send OTP error:', error);
            showMessage('Unable to connect to server. Please try again.', 'error');
        } finally {
            setLoading(false);
        }
    };

    // STEP 2: VERIFY OTP
    const handleVerifyOtp = async (e) => {
        e.preventDefault();

        if (!/^[0-9]{6}$/.test(otp)) {
            showMessage('Please enter a valid 6-digit OTP.', 'error');
            return;
        }

        try {
            setLoading(true);
            setMessage('');

            const response = await fetch(`${API_BASE_URL}/api/application/OTP/verify-otp`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ mobileNo, otp })
            });
            const data = await response.json();

            if (response.ok && data.success && data.resetToken) {
                setResetToken(data.resetToken);
                setStep(3);
                showMessage('OTP verified successfully. You can now reset your password.', 'success');
            } else {
                showMessage(data.message || 'Invalid or expired OTP.', 'error');
            }
        } catch (error) {
            console.error('Verify OTP error:', error);
            showMessage('Unable to verify OTP. Please try again.', 'error');
        } finally {
            setLoading(false);
        }
    };

    // STEP 3: RESET PASSWORD
    const handleResetPassword = async (e) => {
        e.preventDefault();

        if (password.length < 8) {
            showMessage('Password must contain at least 8 characters.', 'error');
            return;
        }
        if (password !== confirmPassword) {
            showMessage('Password and Confirm Password do not match.', 'error');
            return;
        }

        try {
            setLoading(true);
            setMessage('');

            const response = await fetch(`${API_BASE_URL}/api/application/OTP/reset-password`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ mobileNo, resetToken, newPassword: password })
            });
            const data = await response.json();

            if (response.ok && data.success) {

                setIsResetting(true);

                setTimeout(() => {
                    navigate('/slrc/Login');
                }, 3000);

            } else {

                showMessage(data.message || 'Unable to reset password. Please try again.', 'error');

            }
        } catch (error) {
            console.error('Reset password error:', error);
            showMessage('Unable to connect to server. Please try again.', 'error');
        } finally {
            setLoading(false);
        }
    };

    const handleBack = () => {
        setMessage('');
        if (step === 3) {
            setStep(2);
        } else if (step === 2) {
            setStep(1);
            setOtp('');
        } else {
            navigate('/slrc/Login');
        }
    };

    const strength = getStrength(password);
    const mismatch = confirmPassword && password !== confirmPassword;

    return (
        <div className="fp">
            <style>{CSS}</style>

            <div className="fp-shell">
                {/* Brand panel */}
                <aside className="fp-aside">
                    <div className="fp-aside__badge"><ShieldIcon /></div>
                    <h1>Recover your account</h1>
                    <p>Verify your registered mobile number and choose a new password for the SLRC Candidate Portal.</p>
                    <ul>
                        <li>OTP is sent only to your registered number</li>
                        <li>The code expires shortly after it is sent</li>
                        <li>Never share your OTP with anyone</li>
                    </ul>
                </aside>

                {/* Form panel */}
                <main className="fp-main">
                    <ol className="fp-steps" aria-label="Progress">
                        {STEPS.map((label, i) => {
                            const n = i + 1;
                            const state = step === n ? 'is-active' : step > n ? 'is-done' : '';
                            return (
                                <li key={label} className={`fp-steps__item ${state}`} aria-current={step === n ? 'step' : undefined}>
                                    <span className="fp-steps__dot">{step > n ? '✓' : n}</span>
                                    <span className="fp-steps__label">{label}</span>
                                </li>
                            );
                        })}
                    </ol>

                    {message && (
                        <div className={`fp-msg ${messageType}`} role={messageType === 'error' ? 'alert' : 'status'}>
                            {messageType === 'error' ? <AlertIcon /> : <CheckIcon />}
                            <span>{message}</span>
                        </div>
                    )}

                    {/* STEP 1 */}
                    {step === 1 && (
                        <form onSubmit={handleSendOtp} noValidate>
                            <h2>Verify your mobile number</h2>
                            <p className="fp-desc">Enter the mobile number registered with your candidate account. We’ll send a 6-digit OTP to it.</p>

                            <div className="fp-field">
                                <label htmlFor="fp-mobile">Registered mobile number</label>
                                <div className="fp-input">
                                    <PhoneIcon />
                                    <input
                                        id="fp-mobile"
                                        type="tel"
                                        inputMode="numeric"
                                        autoComplete="tel-national"
                                        placeholder="10-digit mobile number"
                                        maxLength={10}
                                        value={mobileNo}
                                        onChange={(e) => { setMobileNo(e.target.value.replace(/\D/g, '')); setMessage(''); }}
                                        required
                                    />
                                </div>
                            </div>

                            <button className="fp-btn" type="submit" disabled={loading}>
                                {loading ? 'Sending OTP…' : 'Send OTP'}
                            </button>
                            <button className="fp-btn fp-btn--ghost" type="button" onClick={handleBack}>
                                Back to login
                            </button>
                        </form>
                    )}

                    {/* STEP 2 */}
                    {step === 2 && (
                        <form onSubmit={handleVerifyOtp} noValidate>
                            <h2>Enter the OTP</h2>
                            <p className="fp-desc">
                                We sent a 6-digit code to the mobile number ending in <strong>{mobileNo.slice(-4)}</strong>.
                            </p>

                            <div className="fp-field">
                                <label htmlFor="fp-otp">One-time password</label>
                                <div className="fp-input">
                                    <KeyIcon />
                                    <input
                                        id="fp-otp"
                                        className="fp-otp"
                                        type="text"
                                        inputMode="numeric"
                                        autoComplete="one-time-code"
                                        placeholder="••••••"
                                        maxLength={6}
                                        value={otp}
                                        onChange={(e) => { setOtp(e.target.value.replace(/\D/g, '')); setMessage(''); }}
                                        required
                                    />
                                </div>
                            </div>

                            <button className="fp-btn" type="submit" disabled={loading}>
                                {loading ? 'Verifying…' : 'Verify OTP'}
                            </button>

                            <div className="fp-row">
                                <button type="button" className="fp-link" onClick={handleBack}>
                                    Change mobile number
                                </button>
                                <button
                                    type="button"
                                    className="fp-link"
                                    onClick={handleSendOtp}
                                    disabled={loading || cooldown > 0}
                                >
                                    {cooldown > 0 ? `Resend OTP in ${cooldown}s` : 'Resend OTP'}
                                </button>
                            </div>
                        </form>
                    )}

                    {/* STEP 3 */}
                    {step === 3 && (
                        <form onSubmit={handleResetPassword} noValidate>
                            <h2>Create a new password</h2>
                            <p className="fp-desc">Your mobile number is verified. Choose a password with at least 8 characters.</p>

                            <div className="fp-field">
                                <label htmlFor="fp-pass">New password</label>
                                <div className="fp-input">
                                    <LockIcon />
                                    <input
                                        id="fp-pass"
                                        type={showPassword ? 'text' : 'password'}
                                        autoComplete="new-password"
                                        placeholder="Enter new password"
                                        value={password}
                                        onChange={(e) => { setPassword(e.target.value); setMessage(''); }}
                                        required
                                    />
                                    <button
                                        type="button"
                                        className="fp-eye"
                                        onClick={() => setShowPassword((s) => !s)}
                                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                                    >
                                        <EyeIcon off={showPassword} />
                                    </button>
                                </div>

                                {password && (
                                    <div className="fp-strength" data-level={strength}>
                                        <div className="fp-strength__bars">
                                            {[1, 2, 3, 4].map((b) => (
                                                <span key={b} className={b <= strength ? 'on' : ''} />
                                            ))}
                                        </div>
                                        <small>{password.length < 8 ? STRENGTH_LABEL[0] : STRENGTH_LABEL[Math.max(strength, 1)]}</small>
                                    </div>
                                )}
                            </div>

                            <div className="fp-field">
                                <label htmlFor="fp-confirm">Confirm new password</label>
                                <div className={`fp-input ${mismatch ? 'has-error' : ''}`}>
                                    <LockIcon />
                                    <input
                                        id="fp-confirm"
                                        type={showPassword ? 'text' : 'password'}
                                        autoComplete="new-password"
                                        placeholder="Re-enter new password"
                                        value={confirmPassword}
                                        onChange={(e) => { setConfirmPassword(e.target.value); setMessage(''); }}
                                        required
                                    />
                                </div>
                                {mismatch && <small className="fp-hint-error">Passwords do not match.</small>}
                            </div>
							
							

                            <button className="fp-btn" type="submit" disabled={loading}>
                                {loading ? 'Updating password…' : 'Reset password'}
                            </button>
                            <button className="fp-btn fp-btn--ghost" type="button" onClick={handleBack}>
                                Back
                            </button>
							
							{isResetting && (
							    <div className="logout-overlay">
							        <div className="logout-popup">
							            <div className="logout-spinner"></div>
							            <h3>Password Reset Successful!</h3>
							            <p>Your password has been updated successfully.</p>
							            <p>Redirecting you to login...</p>
							        </div>
							    </div>
							)}
                        </form>
						
                    )}

                    <footer className="fp-foot">SLRC Candidate Portal · Secure password recovery</footer>
                </main>
            </div>
        </div>
    );
};

const CSS = `
.fp {
    --navy-900: #0b1f3a;
    --navy-700: #14335d;
    --navy-600: #1d4378;
    --ink: #101828;
    --muted: #5b6678;
    --line: #d8e0ea;
    --bg: #eef2f7;
    --ok: #15803d;
    --err: #b42318;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 32px 16px;
    background: var(--bg);
    font-family: Inter, 'Segoe UI', system-ui, -apple-system, Arial, sans-serif;
    color: var(--ink);
    box-sizing: border-box;
}
.fp *, .fp *::before, .fp *::after { box-sizing: border-box; }

.fp-shell {
    width: 100%;
    max-width: 880px;
    display: grid;
    grid-template-columns: 5fr 6fr;
    background: #fff;
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 20px 50px rgba(11, 31, 58, .14), 0 2px 6px rgba(11, 31, 58, .06);
}

/* ---- Brand panel ---- */
.fp-aside {
    background: linear-gradient(160deg, var(--navy-900) 0%, var(--navy-600) 100%);
    color: #fff;
    padding: 44px 36px;
    display: flex;
    flex-direction: column;
    justify-content: center;
}
.fp-aside__badge {
    width: 52px; height: 52px;
    display: grid; place-items: center;
    border-radius: 12px;
    background: rgba(255,255,255,.12);
    border: 1px solid rgba(255,255,255,.22);
    margin-bottom: 22px;
}
.fp-aside__badge svg { width: 26px; height: 26px; }
.fp-aside h1 { margin: 0 0 10px; font-size: 26px; line-height: 1.2; font-weight: 700; letter-spacing: -.01em; }
.fp-aside p { margin: 0 0 26px; color: #cfdcee; font-size: 14px; line-height: 1.65; }
.fp-aside ul { list-style: none; margin: 0; padding: 18px 0 0; border-top: 1px solid rgba(255,255,255,.18); display: grid; gap: 11px; }
.fp-aside li { position: relative; padding-left: 20px; font-size: 13px; color: #e3ecf8; line-height: 1.5; }
.fp-aside li::before { content: ''; position: absolute; left: 2px; top: 7px; width: 7px; height: 7px; border-radius: 50%; background: #7fb0ee; }

/* ---- Form panel ---- */
.fp-main { padding: 36px 38px 22px; display: flex; flex-direction: column; }

.fp-steps { list-style: none; margin: 0 0 28px; padding: 0; display: flex; gap: 8px; }
.fp-steps__item { flex: 1; display: flex; flex-direction: column; gap: 8px; position: relative; }
.fp-steps__item::before { content: ''; height: 4px; border-radius: 4px; background: #e3e8ef; transition: background .25s; }
.fp-steps__item.is-active::before { background: var(--navy-600); }
.fp-steps__item.is-done::before { background: var(--ok); }
.fp-steps__dot { display: none; }
.fp-steps__label { font-size: 12px; font-weight: 600; color: #8792a4; }
.fp-steps__item.is-active .fp-steps__label { color: var(--navy-700); }
.fp-steps__item.is-done .fp-steps__label { color: var(--ok); }

.fp-main h2 { margin: 0 0 6px; font-size: 21px; font-weight: 700; color: var(--navy-900); letter-spacing: -.01em; }
.fp-desc { margin: 0 0 22px; font-size: 14px; line-height: 1.6; color: var(--muted); max-width: 52ch; }
.fp-desc strong { color: var(--ink); }

.fp-field { display: grid; gap: 7px; margin-bottom: 18px; }
.fp-field label { font-size: 13px; font-weight: 600; color: #344054; }

.fp-input { position: relative; display: flex; align-items: center; }
.fp-input > svg:first-child { position: absolute; left: 13px; color: #7a8699; pointer-events: none; }
.fp-input input {
    width: 100%; height: 48px;
    padding: 0 44px 0 42px;
    border: 1px solid var(--line);
    border-radius: 9px;
    background: #fff;
    font: inherit; font-size: 15px; color: var(--ink);
    outline: none;
    transition: border-color .15s, box-shadow .15s;
}
.fp-input input::placeholder { color: #a0a9b8; }
.fp-input input:hover { border-color: #b5c1d1; }
.fp-input input:focus { border-color: var(--navy-600); box-shadow: 0 0 0 3px rgba(29, 67, 120, .16); }
.fp-input.has-error input { border-color: var(--err); }
.fp-input.has-error input:focus { box-shadow: 0 0 0 3px rgba(180, 35, 24, .14); }
.fp-otp { font-size: 20px !important; font-weight: 600; letter-spacing: .5em; font-variant-numeric: tabular-nums; }
.fp-otp::placeholder { letter-spacing: .5em; }

.fp-eye {
    position: absolute; right: 6px;
    width: 36px; height: 36px;
    display: grid; place-items: center;
    border: 0; border-radius: 7px; background: transparent;
    color: #6b778a; cursor: pointer;
}
.fp-eye:hover { background: #f1f4f8; color: var(--navy-700); }

.fp-strength { display: flex; align-items: center; gap: 10px; margin-top: 2px; }
.fp-strength__bars { flex: 1; display: flex; gap: 5px; }
.fp-strength__bars span { flex: 1; height: 4px; border-radius: 3px; background: #e3e8ef; transition: background .2s; }
.fp-strength small { font-size: 12px; font-weight: 600; min-width: 62px; text-align: right; color: var(--muted); }
.fp-strength[data-level="1"] .on { background: #d92d20; }
.fp-strength[data-level="2"] .on { background: #f79009; }
.fp-strength[data-level="3"] .on { background: #65a30d; }
.fp-strength[data-level="4"] .on { background: var(--ok); }
.fp-hint-error { color: var(--err); font-size: 12.5px; }

/* ---- Buttons ---- */
.fp-btn {
    width: 100%; height: 48px;
    border: 0; border-radius: 9px;
    background: var(--navy-700);
    color: #fff; font: inherit; font-size: 15px; font-weight: 600;
    cursor: pointer;
    transition: background .15s, box-shadow .15s;
}
.fp-btn:hover:not(:disabled) { background: var(--navy-900); box-shadow: 0 6px 16px rgba(11, 31, 58, .22); }
.fp-btn:focus-visible, .fp-link:focus-visible, .fp-eye:focus-visible { outline: 3px solid rgba(29, 67, 120, .35); outline-offset: 2px; }
.fp-btn:disabled { opacity: .6; cursor: not-allowed; }
.fp-btn--ghost { margin-top: 10px; height: 44px; background: #fff; color: var(--navy-700); border: 1px solid var(--line); font-weight: 600; font-size: 14px; }
.fp-btn--ghost:hover:not(:disabled) { background: #f4f7fb; border-color: var(--navy-600); box-shadow: none; }

.fp-row { display: flex; justify-content: space-between; gap: 12px; margin-top: 16px; flex-wrap: wrap; }
.fp-link { background: none; border: 0; padding: 4px 0; font: inherit; font-size: 13.5px; font-weight: 600; color: var(--navy-600); cursor: pointer; border-radius: 4px; }
.fp-link:hover:not(:disabled) { text-decoration: underline; }
.fp-link:disabled { color: #8792a4; cursor: not-allowed; }

/* ---- Messages ---- */
.fp-msg { display: flex; gap: 10px; align-items: flex-start; padding: 12px 14px; margin-bottom: 20px; border-radius: 9px; font-size: 13.5px; line-height: 1.5; }
.fp-msg svg { flex: none; margin-top: 1px; }
.fp-msg.success { background: #ecfdf3; border: 1px solid #abefc6; color: #166534; }
.fp-msg.error { background: #fef3f2; border: 1px solid #fecdca; color: var(--err); }

.fp-foot { margin-top: auto; padding-top: 26px; text-align: center; font-size: 12px; color: #8792a4; }

/* ---- Responsive ---- */
@media (max-width: 760px) {
    .fp { padding: 0; align-items: stretch; background: #fff; }
    .fp-shell { grid-template-columns: 1fr; border-radius: 0; box-shadow: none; max-width: none; }
    .fp-aside { padding: 26px 22px; }
    .fp-aside__badge { width: 42px; height: 42px; margin-bottom: 14px; }
    .fp-aside h1 { font-size: 21px; }
    .fp-aside p { margin-bottom: 0; font-size: 13px; }
    .fp-aside ul { display: none; }
    .fp-main { padding: 26px 22px 20px; }
}
@media (prefers-reduced-motion: reduce) {
    .fp * { transition: none !important; }
}
.logout-overlay {
    position: fixed;
    inset: 0;
    background: rgba(11, 31, 58, 0.65);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 99999;
    padding: 20px;
}

.logout-popup {
    width: 100%;
    max-width: 380px;
    background: #fff;
    padding: 35px 25px;
    border-radius: 14px;
    text-align: center;
    box-shadow: 0 15px 45px rgba(0,0,0,0.2);
}

.logout-popup h3 {
    color: #15803d;
    margin: 18px 0 8px;
    font-size: 20px;
}

.logout-popup p {
    color: #667085;
    font-size: 14px;
    margin: 6px 0;
}

.logout-spinner {
    width: 42px;
    height: 42px;
    border: 4px solid #d1fae5;
    border-top-color: #15803d;
    border-radius: 50%;
    margin: auto;
    animation: logoutSpin 0.8s linear infinite;
}

@keyframes logoutSpin {
    to {
        transform: rotate(360deg);
    }
}
`;

export default ForgotPassword;