import React, { useState, useEffect } from 'react';
import { Send, AlertCircle, Info, Mail, ExternalLink } from 'lucide-react';
import { type Language } from '../types';
import { UI_TEXT } from '../data/translations';

const SUPPORT_EMAIL = 'mankaymango@gmail.com';

interface SupportPageProps {
  language: Language;
  userEmail?: string;
  userFullName?: string;
}

export function SupportPage({ language, userEmail, userFullName }: SupportPageProps) {
  const t = UI_TEXT[language];
  const isAr = language === 'ar';

  const [fullName, setFullName] = useState(userFullName || '');
  const [email, setEmail] = useState(userEmail || '');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const [errorText, setErrorText] = useState<string | null>(null);
  const [openedMailtoUrl, setOpenedMailtoUrl] = useState<string | null>(null);

  useEffect(() => {
    if (userFullName && !fullName) setFullName(userFullName);
    if (userEmail && !email) setEmail(userEmail);
  }, [userEmail, userFullName]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText(null);
    setOpenedMailtoUrl(null);

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setErrorText(
        isAr
          ? 'يرجى إدخال الاسم الكامل. / Full name is required.'
          : 'Full name is required. / يرجى إدخال الاسم الكامل.'
      );
      return;
    }

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorText(
        isAr
          ? 'يرجى إدخال بريد إلكتروني صحيح. / Please enter a valid email address.'
          : 'Please enter a valid email address. / يرجى إدخال بريد إلكتروني صحيح.'
      );
      return;
    }

    if (!trimmedSubject) {
      setErrorText(
        isAr
          ? 'يرجى كتابة موضوع الرسالة. / Subject is required.'
          : 'Subject is required. / يرجى كتابة موضوع الرسالة.'
      );
      return;
    }

    if (!trimmedMessage) {
      setErrorText(
        isAr
          ? 'يرجى كتابة نص الرسالة. / Message is required.'
          : 'Message is required. / يرجى كتابة نص الرسالة.'
      );
      return;
    }

    const emailBody = [
      `Full Name: ${trimmedName}`,
      `Email Address: ${trimmedEmail}`,
      '',
      'Message:',
      trimmedMessage,
    ].join('\n');

    const mailtoUrl = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
      trimmedSubject
    )}&body=${encodeURIComponent(emailBody)}`;

    const link = document.createElement('a');
    link.href = mailtoUrl;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setOpenedMailtoUrl(mailtoUrl);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <header className="border-b border-[#28543A]/12 pb-6">
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#28543A]">
          {t.supportTitle}
        </h1>
        <p className="text-sm sm:text-base text-[#28543A]/75 mt-1">
          {t.supportSubtitle}
        </p>
      </header>

      <div className="bg-white border border-[#28543A]/12 rounded-2xl p-4 flex items-start gap-3 text-xs sm:text-sm text-[#28543A]/85">
        <Info className="w-5 h-5 text-[#FF9638] shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-semibold text-[#28543A] flex flex-wrap items-center gap-1.5">
            <span>
              {isAr
                ? 'البريد الرسمي للدعم الفني:'
                : 'Official Technical Support Email:'}
            </span>
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="text-[#4F8B45] underline hover:text-[#28543A]"
              dir="ltr"
            >
              {SUPPORT_EMAIL}
            </a>
          </p>
          <p>
            {isAr
              ? 'عند الضغط على إرسال، سيتم فتح تطبيق البريد الإلكتروني الافتراضي على جهازك مع تعبئة بيانات الرسالة تلقائيًا، ثم يمكنك الضغط على إرسال داخل تطبيق البريد.'
              : 'Submitting this form opens your default email application with the recipient, subject, and message details pre-filled so you can press Send to submit.'}
          </p>
        </div>
      </div>

      <form
        noValidate
        onSubmit={handleSubmit}
        className="bg-white border border-[#28543A]/12 rounded-3xl p-6 sm:p-8 space-y-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#28543A] mb-1">
              {isAr ? 'الاسم الكامل *' : 'Full Name *'}
            </label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-[#FFF9E9] border border-[#28543A]/15 text-sm text-[#28543A]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#28543A] mb-1">
              {isAr ? 'بريدك الإلكتروني *' : 'Your Email Address *'}
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-[#FFF9E9] border border-[#28543A]/15 text-sm text-[#28543A]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#28543A] mb-1">
            {isAr ? 'الموضوع *' : 'Subject *'}
          </label>
          <input
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-[#FFF9E9] border border-[#28543A]/15 text-sm text-[#28543A]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#28543A] mb-1">
            {isAr ? 'الرسالة *' : 'Message *'}
          </label>
          <textarea
            rows={5}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-[#FFF9E9] border border-[#28543A]/15 text-sm text-[#28543A]"
          />
        </div>

        {errorText && (
          <div
            role="alert"
            className="p-4 rounded-xl text-xs sm:text-sm flex items-start gap-2.5 bg-red-50 text-red-800 border border-red-200"
          >
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <span>{errorText}</span>
          </div>
        )}

        {openedMailtoUrl && (
          <div
            role="status"
            className="p-4 rounded-xl text-xs sm:text-sm bg-[#FFF9E9] text-[#28543A] border border-[#FF9638]/40 space-y-2.5"
          >
            <div className="flex items-start gap-2.5">
              <Mail className="w-5 h-5 text-[#FF9638] shrink-0 mt-0.5" />
              <div className="space-y-1.5 leading-relaxed">
                <p dir="rtl" className="font-semibold text-right">
                  تم فتح تطبيق البريد الإلكتروني وتجهيز رسالتك إلى{' '}
                  <span dir="ltr">{SUPPORT_EMAIL}</span>. يرجى الضغط على زر «إرسال» (Send) داخل تطبيق البريد لإرسال الرسالة فعليًا.
                </p>
                <p dir="ltr" className="font-medium text-left text-[#28543A]/90">
                  Your email application has been opened with your message to {SUPPORT_EMAIL}. Please press Send in your email app to submit the message.
                </p>
              </div>
            </div>
            <div className="pt-1">
              <a
                href={openedMailtoUrl}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4F8B45] underline hover:text-[#28543A]"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>
                  {isAr
                    ? 'إذا لم يفتح تطبيق البريد تلقائيًا، اضغط هنا لفتحه'
                    : 'Click here if your email app did not open automatically'}
                </span>
              </a>
            </div>
          </div>
        )}

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#28543A] text-white font-semibold text-sm hover:bg-[#1f422d] transition-colors"
        >
          <Send className="w-4 h-4" />
          <span>{isAr ? 'فتح تطبيق البريد لإرسال الرسالة' : 'Open Email App to Send'}</span>
        </button>
      </form>
    </div>
  );
}
