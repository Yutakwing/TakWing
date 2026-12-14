export const contactFormCopy = {
  en: {
    fallbackLead: 'You can also email me directly:', fallbackDetail: 'If the form cannot confirm submission, your message stays in the form so you can copy it into your email.',
    title: 'Leave me a message', intro: 'Tell me a little about your question or project. You can send your message here without opening an email app.',
    name: 'Your name', email: 'Your email', subject: 'Subject', message: 'Message', send: 'Send message',
    privacy: 'Messages are delivered via FormSubmit to yutakwing001@gmail.com. Your details will be used to respond to your enquiry. Please do not include patient details or confidential student information.',
    sending: 'Sending your message…', success: 'Thank you — your message has been submitted. I’ll reply using the email address you provided.',
    error: 'Your message could not be sent. Your text is still here; please try again.',
    unavailable: 'The message service is awaiting activation. Your text is still here; please try again later.',
    nojs: 'Please enable JavaScript to send a message using this form.',
    trap: 'Leave this empty',
  },
  'zh-hant': {
    fallbackLead: '你也可以直接電郵給我：', fallbackDetail: '如果表格未能確認傳送，留言內容會保留，方便你複製至電郵。',
    title: '給我留言', intro: '有教學、研究或合作方面的查詢？歡迎在下方留言，也可以直接電郵給我。',
    name: '你的姓名', email: '你的電郵', subject: '主旨', message: '留言內容', send: '傳送留言',
    privacy: '留言會經 FormSubmit 傳送至 yutakwing001@gmail.com。你的聯絡資料只會用於回覆查詢。請勿提供病人資料或學生的機密資料。',
    sending: '正在傳送留言……', success: '謝謝，你的留言已傳送。我會透過你提供的電郵回覆。',
    error: '留言未能傳送。內容已保留，請再試一次。', unavailable: '留言服務尚未連接，你的留言未有傳送。',
    nojs: '請啟用 JavaScript，以使用此表格傳送留言。',
    trap: '請留空此欄',
  },
  'zh-hans': {
    fallbackLead: '你也可以直接给我发送邮件：', fallbackDetail: '如果表单未能确认发送，留言内容会保留，方便你复制到邮件中。',
    title: '给我留言', intro: '如果你有教学、研究或合作方面的问题，欢迎在下方留言，也可以直接给我发邮件。',
    name: '你的姓名', email: '你的邮箱', subject: '主题', message: '留言内容', send: '发送留言',
    privacy: '留言会通过 FormSubmit 发送至 yutakwing001@gmail.com。你的联系方式只会用于回复咨询。请勿提供患者资料或学生的机密资料。',
    sending: '正在发送留言……', success: '谢谢，你的留言已发送。我会通过你提供的邮箱回复。',
    error: '留言未能发送。内容已保留，请再试一次。', unavailable: '留言服务尚未连接，你的留言尚未发送。',
    nojs: '请启用 JavaScript，以使用此表单发送留言。',
    trap: '请留空此栏',
  },
};
const escape = value => value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
export function renderContactForm(locale) {
 const c=contactFormCopy[locale];
 return `<section class="message-section" id="contact-form" aria-labelledby="message-title">
  <h2 id="message-title">${c.title}</h2>
  <p class="message-fallback">${c.fallbackLead} <a data-contact-email href="mailto:yutakwing001@gmail.com">yutakwing001@gmail.com</a> — ${c.fallbackDetail}</p>
  <form method="post" data-contact-form data-sending="${escape(c.sending)}" data-success="${escape(c.success)}" data-error="${escape(c.error)}" data-unavailable="${escape(c.unavailable)}">
   <div class="message-fields"><label>${c.name}<input name="name" autocomplete="name" maxlength="100" required></label>
   <label>${c.email}<input name="email" type="email" autocomplete="email" maxlength="254" required></label></div>
   <label>${c.subject}<input name="subject" maxlength="160" required></label>
   <label>${c.message}<textarea name="message" rows="7" minlength="10" maxlength="5000" required></textarea></label>
   <div class="message-trap" aria-hidden="true"><label>${c.trap}<input name="company_website" tabindex="-1" autocomplete="off"></label></div>
   <p class="message-privacy" id="message-privacy">${c.privacy}</p>
   <button type="submit" class="primary-link" disabled>${c.send}</button>
   <p data-contact-status role="status" aria-live="polite"></p>
   <noscript><p>${c.nojs}</p></noscript>
  </form></section>`;
}
