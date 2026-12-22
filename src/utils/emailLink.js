const EMAIL_ADDRESS = "imammularif@gmail.com";

export function getEmailLinkProps(isTouchDevice, subject) {
  const encodedSubject = subject ? encodeURIComponent(subject) : "";

  if (isTouchDevice) {
    return {
      href: encodedSubject
        ? `mailto:${EMAIL_ADDRESS}?subject=${encodedSubject}`
        : `mailto:${EMAIL_ADDRESS}`,
      target: undefined,
      rel: undefined,
    };
  }

  return {
    href: encodedSubject
      ? `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL_ADDRESS}&su=${encodedSubject}`
      : `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL_ADDRESS}`,
    target: "_blank",
    rel: "noopener noreferrer",
  };
}
