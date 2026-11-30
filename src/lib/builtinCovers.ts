import { buildMediaUrl } from "./tauri";

const COVER_GROUPS: ReadonlyArray<readonly [file: string, keys: readonly string[]]> = [
  ["Tangtang.webp", ["汤汤", "Tangtang"]],
  ["Rossi.webp", ["洛茜", "Rossi"]],
  ["EndministratorMale.webp", ["男主", "Endministrator", "EndministratorMale", "管理员"]],
  ["EndministratorFemale.webp", ["女主", "EndministratorF", "EndministratorFemale", "女管"]],
  ["Perlica.webp", ["佩丽卡", "Perlica", "prelica"]],
  ["ChenQianyu.webp", ["陈千语", "Chen Qianyu", "ChenQianyu", "chen", "陈"]],
  ["Laevatain.webp", ["莱万汀", "Laevatain"]],
  ["Yvonne.webp", ["伊冯", "Yvonne"]],
  ["Gilberta.webp", ["洁尔佩塔", "Gilberta"]],
  ["Ardelia.webp", ["艾尔黛拉", "Ardelia", "艾尔黛菈"]],
  ["Ember.webp", ["余烬", "Ember"]],
  ["LastRite.webp", ["别礼", "Last Rite", "LastRite"]],
  ["Lifeng.webp", ["黎风", "Lifeng"]],
  ["Pogranichnik.webp", ["骏卫", "Pogranichnik"]],
  ["Alesh.webp", ["阿列什", "Alesh"]],
  ["Arclight.webp", ["弧光", "Arclight"]],
  ["Avywenna.webp", ["艾维文娜", "Avywenna"]],
  ["DaPan.webp", ["大潘", "Da Pan", "DaPan"]],
  ["Snowshine.webp", ["昼雪", "Snowshine"]],
  ["Wulfgard.webp", ["狼卫", "Wulfgard"]],
  ["Xaihi.webp", ["赛希", "Xaihi"]],
  ["Akekuri.webp", ["秋栗", "Akekuri"]],
  ["Antal.webp", ["安塔尔", "Antal"]],
  ["Catcher.webp", ["卡契尔", "Catcher"]],
  ["Estella.webp", ["埃特拉", "Estella"]],
  ["Fluorite.webp", ["萤石", "Fluorite"]],
  ["ZhuangFangyi.webp", ["庄方宜", "Zhuang Fangyi", "ZhuangFangyi", "zhuangfy", "fangyi"]],
  ["MiFu.webp", ["弭弗", "Mi Fu", "MiFu"]],
  ["Camille.webp", ["卡缪", "Camille", "卡繆"]],
  ["Arcane.webp", ["诀", "Arcane", "lizhiyan", "オクギ"]],
  ["Liino.webp", ["梨诺", "Liino", "リーノ"]],
  ["Si.webp", ["祀", "Si", "jsspsi"]],
  ["Typhoea.webp", ["提弗洛斯", "Typhoea", "Typhoeus"]],
  ["Kay.webp", ["小刻", "Kay", "Ceobe", "Cerube", "刻俄柏", "刻露彼", "ケオベ"]],
  ["NPC.webp", ["NPC"]],
  ["OpenWorld.webp", ["大世界", "OpenWorld"]],
  ["UI.webp", ["UI"]],
  ["Function.webp", ["功能", "Function", "Functions"]],
  ["Weapons.webp", ["武器", "Weapons", "Weapon"]],
  ["Others.webp", ["其他", "Others", "Other"]],
];

function normalizeCoverKey(raw: string): string {
  return String(raw ?? "")
    .trim()
    .toLowerCase()
    .replace(/[\s_-]+/g, "");
}

export const BUILTIN_COVER_FILE_BY_KEY: Record<string, string> = (() => {
  const map: Record<string, string> = {};
  for (const [file, keys] of COVER_GROUPS) {
    for (const key of keys) {
      map[normalizeCoverKey(key)] = `/covers/${file}`;
    }
  }
  return map;
})();

export function getBuiltinCharacterCoverUrl(
  name: string,
  aliases?: string[]
): string | null {
  const candidates = [name, ...(aliases ?? [])];
  for (const cand of candidates) {
    const k = normalizeCoverKey(cand);
    if (k && BUILTIN_COVER_FILE_BY_KEY[k]) {
      return BUILTIN_COVER_FILE_BY_KEY[k];
    }
  }
  return null;
}

export function resolveCharacterCoverUrl(item: {
  name: string;
  aliases?: string[];
  coverPath?: string | null;
  coverMtime?: number;
}): string | null {
  return buildMediaUrl(item.coverPath, item.coverMtime) ??
    getBuiltinCharacterCoverUrl(item.name, item.aliases);
}
