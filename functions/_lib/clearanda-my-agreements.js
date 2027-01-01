// Prototype placeholder agreements for Clearanda "Check my job".
// Word-for-word from clearanda-placeholder-agreements.md.
// Prototype drafts only; an attorney writes the final versions before launch.

export const RECORDING_AGREEMENT_VERSION = "recording-draft-1";
export const JOB_AGREEMENT_VERSION = "job-draft-1";

export function getRecordingAgreement() {
  return {
    version: RECORDING_AGREEMENT_VERSION,
    draft_notice: "Draft for review. Not a final agreement.",
    heading: "Before you film",
    summary:
      "We'll record video and sound of your space to make your item list. It's private, and you can ask us to delete it. Please read this and tap the box to continue.",
    checkbox_label:
      "I've read and agree to the Recording Agreement, the Terms of Service and the Privacy Policy. I agree to Clearanda recording video and sound.",
    primary_button: "Start filming",
    secondary_button: "Not now",
    title: "Recording Agreement",
    sections: [
      {
        heading: "1. What we record",
        body: "When you tap Start filming, your phone records video and sound. That includes your space, the items in it and anything said while you film. You can replay each video before you send it. Nothing is sent to us until you tap Submit.",
      },
      {
        heading: "2. Why we record it",
        body: "We use your videos to make your item list, prepare your estimate or quote, plan the work and help settle any questions about it later.",
      },
      {
        heading: "3. AI helps make your list",
        body: "AI services turn your words into text, pick out the items in your video and sort them by what you said. AI can make mistakes. Please check your list. A person on our team reviews it before any price is final.",
      },
      {
        heading: "4. Who can see it",
        body: "Our team can see your videos, pictures and list. We share only what's needed with the partners who price or do your work, and with the companies that provide our storage and AI services. We won't use your videos or pictures in advertising without your separate permission. We don't sell them.",
      },
      {
        heading: "5. How long we keep it",
        body: "We delete your walkthrough videos and pictures 90 days after your job is done, or 90 days after your last activity if you don't book. You can ask us to delete them sooner. We may keep them longer if we need them for a damage claim or if the law requires it.",
      },
      {
        heading: "6. Other people in the room",
        body: "In California and some other states, everyone being recorded has to know and agree. Please tell anyone who might be seen or heard in your video before you film, and make sure they're okay with it. Please don't film anyone who hasn't agreed.",
      },
      {
        heading: "7. Private things",
        body: "Please avoid filming people's faces, passwords, bank cards, medical papers, legal papers or anything you don't want us to see.",
      },
      {
        heading: "8. Your right to film this space",
        body: "You confirm that you own or live in this space, or that you have the owner's or occupant's permission to film it.",
      },
      {
        heading: "9. Estimates are not final",
        body: "The list and estimate made from your video are a starting point, not a final price. No work starts until you approve the final price and date.",
      },
      {
        heading: "10. Our phone calls with you",
        body: "If you call us or ask us to call you, we'll tell you if the call is recorded.",
      },
      {
        heading: "11. Changing your mind",
        body: "You can stop at any time. Before you submit, close the page and nothing is sent. After you submit, ask us to delete your videos on your account page, by calling (626) 645-9140 or by emailing hello@avataragency.ai.\n\nOur Terms of Service and Privacy Policy also apply.",
      },
    ],
  };
}

export function getJobAgreement(job) {
  const services = job.services || "Sorting, selling, donating, hauling and a final sweep";
  const address = job.property_address || "123 Sample Street, Los Angeles, CA 90000";
  const workDate = job.work_date || "Tuesday, January 19, 2027";
  const arrivalWindow = job.arrival_window || "arriving between 9 and 11 am";
  const finalPrice = job.final_price || "$2,480";
  const jobNumber = job.job_id || "CL-SAMPLE-01";
  const customerName = job.customer_name || "Dana Ruiz";

  return {
    version: JOB_AGREEMENT_VERSION,
    draft_notice: "Draft for review. Not a final agreement.",
    heading: "Your job at a glance",
    summary:
      services +
      " at " +
      address +
      " on " +
      workDate +
      " for " +
      finalPrice +
      ". Nothing leaves before you approve. Please read this and tap the box to approve.",
    keep_line: finalPrice + " · " + workDate + ", " + arrivalWindow,
    checkbox_label:
      "I've read and agree to the Clearanda Job Agreement. I approve the item list, the price and the date.",
    primary_button: "Approve price and date",
    secondary_button: "I have a question",
    confirm_line:
      "You're approving " + finalPrice + " and " + workDate.replace(", 2027", "") + ". Nothing leaves before then.",
    title: "Clearanda Job Agreement",
    header_lines: [
      "Job number: " + jobNumber,
      "Customer: " + customerName,
      "Property: " + address,
      "Agreement version: " + JOB_AGREEMENT_VERSION,
    ],
    intro:
      `This agreement is between you and [Clearanda's legal company name] ("Clearanda," "we" or "us"). It covers the job described here, together with our Terms of Service. If the two say different things, this agreement applies to your job.`,
    sections: [
      {
        heading: "1. What we'll do",
        body:
          "We'll arrange these services: " +
          services +
          ". Your approved item list is part of this agreement. It shows what's moving with you and what will be sold, donated, thrown out or left in place. Anything not on the list isn't included unless we both agree in writing.",
      },
      {
        heading: "2. Price",
        body:
          "Your price is " +
          finalPrice +
          ". It covers the services and items listed here. [What's included, such as labor, trucks, disposal fees and taxes.]",
      },
      {
        heading: "3. If something changes",
        body: "If there's more to do than your walkthrough showed, or the conditions are different, we'll tell you the new price before we do that work. You can approve it or say no. We won't charge you for extra work you didn't approve.",
      },
      {
        heading: "4. Payment",
        body: "[Deposit, when payment is due, how to pay and what happens if a payment is late.]",
      },
      {
        heading: "5. Dates",
        body:
          "The work is planned for " +
          workDate +
          ", " +
          arrivalWindow +
          ". If we need to change the date, we'll tell you as soon as we can. Weather, building rules, access or safety can cause delays.",
      },
      {
        heading: "6. Changing or canceling",
        body: "[How to change or cancel, any fees, and any notice and right to cancel that the law requires.] Nothing here takes away a right to cancel that the law gives you.",
      },
      {
        heading: "7. Your right to decide",
        body: "You confirm that you own these items, or that you have the authority to decide what happens to them. If you're acting for an estate, a business or another person, you confirm that you have that authority and can show proof if we ask. If family members, heirs, co-owners or tenants may have a claim to an item, please settle that before the work starts.",
      },
      {
        heading: "8. Once it's gone",
        body: "You can change your mind about an item until it leaves the property. After an item is sold, donated, recycled or thrown out, we may not be able to get it back. Please do a last check before the crew starts.",
      },
      {
        heading: "9. Valuables and personal papers",
        body: "Before the work starts, please remove cash, jewelry, identification, medicines, family papers, photos and anything else you want to keep. If our crew finds something that looks valuable or personal, they'll set it aside and tell you. [How found items are recorded, stored and returned.]",
      },
      {
        heading: "10. Items for sale",
        body: "We can't promise that an item will sell, or for how much. Sale partners work under their own agreement with you, which covers their commission and how you're paid.",
      },
      {
        heading: "11. Donations",
        body: "Each charity decides what it can accept. If it can't take an item, we'll [recycle it, throw it out or ask you first]. A donation receipt isn't tax advice and doesn't set an item's value.",
      },
      {
        heading: "12. Moving",
        body: "A licensed, independent mover handles anything moving with you. The mover gives you its own estimate and agreement and is responsible for your things while it has them.",
      },
      {
        heading: "13. What we can't take",
        body: "We may not be able to take chemicals, paint, fuel, medical waste, weapons, ammunition or anything illegal or unsafe to handle. Please tell us about these, and about asbestos, mold, pests or unsafe floors, before we arrive.",
      },
      {
        heading: "14. Access and safety",
        body: "Please make sure we can get in and that we have permission to be there. Tell us about stairs, elevators, parking and building rules. Keep children, pets and visitors away while the crew is working, and leave the lifting to us. The crew may stop if something isn't safe.",
      },
      {
        heading: "15. Computers and phones",
        body: "Back up and sign out of any device before it leaves. Tell us if you need its data destroyed.",
      },
      {
        heading: "16. Photos of the work",
        body: "We may take before and after photos for your records and ours. We won't use them in advertising without your separate permission.",
      },
      {
        heading: "17. Our partners",
        body: "Independent companies do some or all of the work. Each one is responsible for its own crew, vehicles, insurance and the damage or injury it causes. If there's a problem, tell us and we'll help you reach the right company. [Insurance that Clearanda and its partners must carry.]",
      },
      {
        heading: "18. If something is damaged or missing",
        body: "Tell us as soon as you can, with a description and photos. [Time limit and steps for a claim.]",
      },
      {
        heading: "19. Limits on responsibility",
        body: "[To be written by the attorney.] Nothing in this agreement limits responsibility that the law doesn't allow us to limit.",
      },
      {
        heading: "20. If we disagree",
        body: "Please contact us first so we can try to fix it. [How disputes are handled and which state's law applies.]",
      },
      {
        heading: "21. Agreeing online",
        body: "By ticking the box and tapping Approve, you agree to sign this agreement electronically. You can download a copy from your account at any time, or ask us for a paper copy.",
      },
    ],
  };
}
