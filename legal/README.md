# Draft Contributor License Agreements

> **These are drafts for review by the Board and legal counsel. They are not in effect, and nobody should sign them yet.** They are kept in the repository for review and are
> not published to the website.

These drafts put into practice the custodial model proposed for [Project Types](../project-governance/project-types.md) in issue #83: authors keep the copyright in their
work, and the CDCF holds Foundation Projects in custody through licenses. That model replaces the statement, still in Project Types until it is adopted, that the intellectual
property of a Foundation Project belongs to the CDCF. These drafts assume it is adopted. Under the bylaws (Art. IV §6), the Board adopts the final text as Foundation policy.

| Document                                              | Who signs                                                                          |
| :---------------------------------------------------- | :--------------------------------------------------------------------------------- |
| [Individual CLA](./individual-cla.md)                 | Each maintainer, and each contributor whose work is merged                         |
| [Corporate CLA and Project Grant](./corporate-cla.md) | An institution whose employees or volunteers contribute, or that grants a codebase |

An individual who brings an existing codebase grants it through Schedule A of the Individual CLA. An institution does so through Schedule B of the Corporate CLA. Together these
are the "project grant" made at graduation.

## Sources

| Source                                                                                       | What these drafts take from it                                                                                                                                                    |
| :------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Apache Individual CLA v2.2](https://www.apache.org/licenses/icla.pdf)                       | The structure and most of the text: definitions, copyright and patent grants, the patent-litigation clause, representations, "AS IS" support terms, third-party work, notice duty |
| [Apache Software Grant and Corporate CLA](https://www.apache.org/licenses/cla-corporate.pdf) | Designated employees (Schedule A) and a concurrent grant of an existing codebase (Schedule B)                                                                                     |
| [Developer Certificate of Origin 1.1](https://developercertificate.org/) (Linux Foundation)  | Reproduced unchanged as Appendix 1, with a sign-off on every commit                                                                                                               |
| [Eclipse Contributor Agreement 3.1](https://www.eclipse.org/legal/eca/)                      | Combining a contributor agreement with the DCO; the explicit statement that "You still own Your Contributions"                                                                    |

## What is specific to the CDCF

- **Custody stated up front.** Each agreement says before its terms that the contributor keeps the copyright and that the Foundation holds projects in custody.
- **The Foundation's commitments (§4).** Apache promises only not to act against the public benefit or its nonprofit status. These drafts add that the Foundation will distribute
  contributions only under open-source licenses (or, for documentation, data, and standards, an open content license the Board approves), will preserve attribution, and will
  act only within its bylaws' purposes.
- **Scope of the Work.** It covers data repositories and technical standards curated by the Catholic Engineering Task Force, not only software.
- **Ecclesiastical texts (§7).** Material whose rights belong to a Church authority or its publisher, such as approved liturgical translations, must name the rights holder and its
  terms, consistent with the [trusted-data memo](../research/trusted-data-infrastructure-catholic-ministry.md).
- **Names and marks (§8).** The CLA grants no trademark rights; names and logos are assigned separately at graduation.
- **Canonical permissions (Corporate CLA §5.1).** An ecclesiastical juridic person represents that any permission required by canon law or its statutes has been obtained.
- **Volunteers.** The Corporate CLA covers volunteers as well as employees, since many Catholic institutions rely on them.

## Open questions for the Board and counsel

1. **Reuse of the Apache text.** Many projects adapt the Apache CLAs, but counsel should confirm the terms on which the text may be reused and whether attribution is needed. The
   DCO may only be copied verbatim, which is why it is attached unchanged.
2. **Open-license commitment.** §4.1 means the Foundation can never relicense contributions under proprietary terms. This is intended, in line with the manifesto's commons, but it
   is a commitment Apache does not make.
3. **Governing law and the Foundation's legal name.** Both are left for counsel.
4. **Re-confirmation.** Eclipse asks contributors to re-confirm its agreement every three years. Should the CDCF?
5. **How agreements are signed and recorded.** A GitHub check (such as CLA Assistant or the Linux Foundation's EasyCLA) can block merges until the contributor has signed. Signers'
   data needs a privacy policy, as Apache has.
6. **Minors.** Whether contributors under the age of majority may sign, and with whose consent.
7. **Canonical review.** Whether a canonist should review the representation in Corporate CLA §5.1, and whether granting licenses can ever touch the rules on alienation of
   ecclesiastical goods.
8. **Trademark assignment.** The separate agreement assigning a project's name and marks at graduation is not yet drafted.
