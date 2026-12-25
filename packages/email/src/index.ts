export type { EmailProvider, SendEmailParams, SendResult, Attachment } from "./types";
export { ResendProvider } from "./resendProvider";
export { GmailProvider } from "./gmailProvider";
export { LocalProvider } from "./localProvider";
export {
  renderReportDeliveryEmail,
  reportDeliverySubject,
  renderPurchaseConfirmationEmail,
  purchaseConfirmationSubject,
  renderAccessLinkEmail,
  accessLinkSubject,
} from "./templates/customer";
export { renderCheckoutReminderEmail } from "./templates/checkoutReminder";
export { renderRecommendationNudgeEmail } from "./templates/recommendationNudge";
export { renderPrivacyConfirmEmail } from "./templates/privacyConfirm";
export { renderReportPreparingEmail } from "./templates/reportPreparing";
export { renderPaymentFailedEmail } from "./templates/paymentFailed";
export { renderRefundConfirmationEmail } from "./templates/refundConfirmation";
