/**
 * Registered details of the company that runs the sites, shown on the legal pages.
 * Fields left empty are skipped in the text, so fill them in here and both pages update.
 */
export const COMPANY = {
  legalName: 'SysFormers spółka z ograniczoną odpowiedzialnością',
  shortName: 'SysFormers sp. z o.o.',
  /** Seat in the locative case, as used in "z siedzibą w …" */
  seat: 'Krakowie',
  /** Street, building number, postal code and city */
  address: 'ul. Jana Kantego Federowicza 35/21, 30-392 Kraków',
  /** Registry court, e.g. "Sąd Rejonowy … Wydział Gospodarczy KRS" */
  court: 'Sąd Rejonowy dla Krakowa-Śródmieścia w Krakowie, XI Wydział Gospodarczy Krajowego Rejestru Sądowego',
  krs: '0000878291',
  nip: '6762590859',
  regon: '387919341',
  /** Share capital, e.g. "5 000 zł" */
  shareCapital: '10 000,00 zł',
  sites: ['potega.ai', 'sysformer.com'],
} as const;

/** Full identification of the company in one sentence fragment, built from the fields that are filled in */
export const companyIdentification = (): string => {
  const c = COMPANY;
  return [
    `${c.legalName} z siedzibą w ${c.seat}`,
    c.address && `adres: ${c.address}`,
    c.krs && `wpisana do rejestru przedsiębiorców Krajowego Rejestru Sądowego${c.court ? ` prowadzonego przez ${c.court}` : ''} pod numerem KRS ${c.krs}`,
    c.nip && `NIP ${c.nip}`,
    c.regon && `REGON ${c.regon}`,
    c.shareCapital && `kapitał zakładowy ${c.shareCapital}`,
  ]
    .filter(Boolean)
    .join(', ');
};

export const SITES_LABEL = COMPANY.sites.join(' i ');
