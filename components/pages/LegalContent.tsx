import { PageHero } from '@/components/content';

function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <PageHero eyebrow="Blueprint Group" title={title} description="Last Updated: November 2026" />
      <section className="section">
        <div className="wrap legal-content">{children}</div>
      </section>
    </>
  );
}

export function TermsOfService() {
  return (
    <LegalPage title="Terms of Service">
      <p>Welcome to <strong>Blueprint Group of Companies</strong>. These Terms of Service outline the conditions under which we provide our services and govern your use of our website. By accessing our website, requesting a quotation or engaging our services, you agree to these terms.</p>
      <h2>1. Our Services</h2>
      <p>Blueprint provides construction and related services, including general construction, fencing, architectural services, project coordination, subcontracting and other related services.</p>
      <p>The scope of work will be discussed and agreed upon with the client before the commencement of each project.</p>
      <h2>2. Client Responsibilities</h2>
      <p>To help us provide our services efficiently, clients are expected to:</p>
      <ul>
        <li>Provide accurate and complete information about the project and site requirements.</li>
        <li>Provide access to the property or worksite as reasonably required.</li>
        <li>Supply any necessary documents, plans, drawings, approvals or specifications.</li>
        <li>Communicate any changes to the project requirements in a timely manner.</li>
        <li>Respond promptly to requests for additional information or approvals.</li>
        <li>Make payments according to the agreed terms.</li>
        <li>Ensure that any responsibilities assigned to them under the service agreement are fulfilled.</li>
      </ul>
      <h2>3. Fees and Payments</h2>
      <p>Our service fees and project costs will be communicated to clients through a quotation, invoice or service agreement before work begins.</p>
      <p>Payment terms, deposits and instalment arrangements will be outlined in the relevant quotation or agreement. Any additional costs arising from changes in project scope, materials, labour or unforeseen circumstances will be communicated to the client for approval where applicable.</p>
      <h2>4. Confidentiality</h2>
      <p>We respect the privacy of our clients and handle personal, business and project-related information with care. Information will only be shared where necessary to provide the requested services, with appropriate authorisation, or where required or permitted by law. Please refer to our <a href="/privacy-notice/">Privacy Notice</a> for further details.</p>
      <h2>5. Project Work and Responsibilities</h2>
      <p>Blueprint will make reasonable efforts to complete agreed work in accordance with the approved scope, specifications and agreed project arrangements.</p>
      <p>Project timelines may be affected by weather conditions, material availability, unforeseen site conditions, changes requested by the client, delays by third parties or other circumstances beyond our reasonable control.</p>
      <p>Any changes to the agreed scope of work may affect the project cost and completion timeframe. Such changes will be discussed with the client before proceeding.</p>
      <h2>6. Cancellations and Refunds</h2>
      <p>If you wish to cancel a project or service, please notify us as soon as possible.</p>
      <p>Any refund of payments made will depend on the work already completed, materials purchased, costs incurred and the terms agreed upon in the relevant quotation or service agreement.</p>
      <p>Deposits and payments relating to materials, labour or services already provided may be non-refundable where applicable.</p>
      <h2>7. Changes to Our Services and Terms</h2>
      <p>Blueprint reserves the right to update its services and these Terms of Service when necessary. Any updates will be published on our website and will take effect from the date stated.</p>
      <h2>8. Governing Law</h2>
      <p>These Terms of Service are governed by the laws of the Cayman Islands.</p>
      <h2>9. Contact Us</h2>
      <p>If you have any questions about these Terms of Service or our services, please contact us:</p>
      <p><strong>Email:</strong> <a href="mailto:info@blueprint.ky">info@blueprint.ky</a><br /><strong>Telephone / WhatsApp:</strong> <a href="tel:+13459264546">+1 (345) 926-4546</a></p>
      <p>Thank you for choosing Blueprint. We appreciate your trust and look forward to working with you.</p>
    </LegalPage>
  );
}

export function PrivacyNotice() {
  return (
    <LegalPage title="Privacy Notice">
      <p>At <strong>Blueprint Group of Companies</strong>, we respect your privacy and are committed to protecting your personal information. This Privacy Notice explains how we collect, use, store and share your information when you visit our website, contact us, request a quotation or use our construction and related services.</p>
      <h2>1. Information We Collect</h2>
      <p>We may collect personal information that you provide to us, including:</p>
      <ul>
        <li>Your name, address, telephone number and email address.</li>
        <li>Property, project and site details, including location and project requirements.</li>
        <li>Architectural drawings, building plans, photographs and other project-related documents.</li>
        <li>Information relating to construction, fencing and other services requested.</li>
        <li>Contract details, quotations, invoices and payment or transaction information.</li>
        <li>Business information and details relating to suppliers, subcontractors and other project representatives.</li>
        <li>Any other information reasonably necessary to provide our services.</li>
      </ul>
      <h2>2. How We Use Your Information</h2>
      <p>We use your information to respond to enquiries, prepare quotations, assess project requirements, provide construction and related services, coordinate projects, communicate with clients, manage contracts and payments, and maintain business records.</p>
      <p>We may also use your information to coordinate with suppliers, subcontractors, architects, engineers and other professionals involved in delivering your project.</p>
      <p>We only use your information for legitimate business purposes connected with the services you request.</p>
      <h2>3. Sharing Your Information</h2>
      <p>We do not sell or rent your personal information. Where necessary, we may share relevant information with employees, contractors, subcontractors, suppliers, professional consultants, government departments and other authorised parties involved in delivering our services or meeting legal requirements.</p>
      <h2>4. Protecting Your Information</h2>
      <p>We implement appropriate technical and organisational measures to protect your personal information against unauthorised access, alteration, disclosure, loss or destruction. We take reasonable steps to ensure that your information remains secure and confidential.</p>
      <h2>5. Information Retention</h2>
      <p>We retain your personal information only for as long as necessary to fulfil the purposes for which it was collected or as required by law.</p>
      <h2>6. Your Privacy Rights</h2>
      <p>You have the right to access your personal information, request correction of inaccurate information, request deletion of your information where applicable, and withdraw your consent at any time where consent is the basis for its use.</p>
      <h2>7. Changes to This Privacy Notice</h2>
      <p>We may update this Privacy Notice from time to time. Any changes will be published on our website with the revised date.</p>
      <h2>8. Contact Us</h2>
      <p>If you have questions about this Privacy Notice or how your personal information is handled, please contact us:</p>
      <p><strong>Email:</strong> <a href="mailto:info@blueprint.ky">info@blueprint.ky</a><br /><strong>Telephone / WhatsApp:</strong> <a href="tel:+13459458006">+1 (345) 945-8006</a> / <a href="tel:+13459264546">+1 (345) 926-4546</a></p>
      <p>At <strong>Blueprint</strong>, we value your trust and are committed to handling your personal information with care, respect and confidentiality.</p>
    </LegalPage>
  );
}
