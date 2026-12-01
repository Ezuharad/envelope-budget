// Reading and backing up data.json (iCloud, or the phone if iCloud is off).
let fm;
try { fm = FileManager.iCloud(); fm.documentsDirectory(); }
catch (e) { fm = FileManager.local(); }
const DIR = fm.joinPath(fm.documentsDirectory(), "EnvelopeBudget");
const PATH = fm.joinPath(DIR, "data.json");
const BACKUP = fm.joinPath(DIR, "data-backup.json");

async function loadData(backup = true) {
  if (!fm.fileExists(DIR)) fm.createDirectory(DIR, true);
  if (fm.fileExists(PATH)) {
    if (fm.isFileStoredIniCloud(PATH)) await fm.downloadFileFromiCloud(PATH);
    const raw = fm.readString(PATH);
    try {
      const d = JSON.parse(raw);
      if (backup) fm.writeString(BACKUP, raw);
      return d;
    } catch (e) {
      fm.writeString(fm.joinPath(DIR, `data-corrupt-${Date.now()}.json`), raw);
    }
  }
  return { version: 1, envelopes: [], expenses: [], budgets: {} };
}
