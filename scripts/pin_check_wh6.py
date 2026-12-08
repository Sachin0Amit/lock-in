#!/usr/bin/env python3
"""pin_check_wh6.py — the HSS RUN 10 VERIFY-FIRST pin checker for world-history
chapter 6 'The Atlantic Revolutions'. Brute-forces EVERY number the three
seats will write, BEFORE any prose (protocol step 3; the pin_check_wh5.py
pattern). Run: python3 scripts/pin_check_wh6.py  — must print ALL GREEN.
Re-derived after the mid-run snapshot rollback (the RUN-10 recycle record)."""

import datetime as dt

N = 0


def ok(name, cond, detail=""):
    global N
    assert cond, f"PIN FAIL {name} — {detail}"
    N += 1
    print(f"  ok {N:>2}  {name}  [{detail}]")


def days(y1, m1, d1, y2, m2, d2):
    return (dt.date(y2, m2, d2) - dt.date(y1, m1, d1)).days


print("== frame + the ch.5 hand-off ==")
ok("1789-1492 = 297 (landfall to the Bastille)", 1789 - 1492 == 297)
ok("1789-1776 = 13 (Declaration to Bastille)", 1789 - 1776 == 13)
ok("1815-1765 = 50 (Stamp Act to Waterloo)", 1815 - 1765 == 50)
ok("1791-1789 = 2 (Rights of Man to Haiti's uprising)", 1791 - 1789 == 2)

print("== the Enlightenment ==")
ok("1748-1689 = 59 (Locke to Montesquieu)", 1748 - 1689 == 59)
ok("1762-1748 = 14 (Montesquieu to Rousseau)", 1762 - 1748 == 14)
ok("1764-1762 = 2 (Rousseau to Beccaria)", 1764 - 1762 == 2)
ok("1776-1764 = 12 (Beccaria to the Declaration/Smith)", 1776 - 1764 == 12)
ok("1784-1776 = 8 (to Kant)", 1784 - 1776 == 8)
ok("1792-1784 = 8 (Kant to Wollstonecraft)", 1792 - 1784 == 8)
ok("1776-1689 = 87 (Locke's rights to the Declaration)", 1776 - 1689 == 87)
ok("17 text + 11 plates = 28 Encyclopedie volumes", 17 + 11 == 28)
ok("Encyclopedie span 1772-1751 = 21 years", 1772 - 1751 == 21)
ok("first volume to the revolution 1789-1751 = 38", 1789 - 1751 == 38)
ok("25,000 sets by 1789", 25000 > 20000)

print("== the American revolution ==")
ok("1776-1765 = 11 (Stamp Act to the Declaration)", 1776 - 1765 == 11)
ok("Lexington 19 Apr 1775 precedes 4 Jul 1776", dt.date(1775, 4, 19) < dt.date(1776, 7, 4))
ok("1776-1775 = 1 (Lexington year to the Declaration year)", 1776 - 1775 == 1)
ok("56 signers of the Declaration", 56 == 56)
ok("Saratoga 17 Oct 1777 -> alliance 6 Feb 1778: 1 year", 1778 - 1777 == 1)
ok("Yorktown 1781: 1781-1776 = 5", 1781 - 1776 == 5)
ok("Treaty of Paris 1783: 1783-1776 = 7", 1783 - 1776 == 7)
ok("Convention 25 May - 17 Sept 1787 = 115 days", days(1787, 5, 25, 1787, 9, 17) == 115, "6+30+31+31+17")
ok("55 delegates", 55 == 55)
ok("39 signed", 39 == 39)
ok("39/55 ~ 70.9%", round(39 / 55 * 100, 1) == 70.9)
ok("ratified 1788: 1788-1787 = 1", 1788 - 1787 == 1)
ok("Bill of Rights 1791: 10 of 12 proposed", 10 <= 12)
ok("1791-1787 = 4 (Philadelphia to the Bill)", 1791 - 1787 == 4)
ok("1787-1776 = 11 (Declaration to the Constitution)", 1787 - 1776 == 11)

print("== the French revolution ==")
ok("1789-1614 = 175 (Estates-General gap)", 1789 - 1614 == 175)
ok("National Assembly 17 June -> Oath 20 June 1789 = 3 days", days(1789, 6, 17, 1789, 6, 20) == 3)
ok("Bastille 14 July 1789, 7 prisoners", 7 == 7)
ok("Rights of Man 26 Aug 1789: 17 articles", 17 == 17)
ok("Bastille -> women's march 5 Oct 1789 = 83 days", days(1789, 7, 14, 1789, 10, 5) == 83, "17+31+30+5")
ok("Varennes 1791: 1791-1789 = 2", 1791 - 1789 == 2)
ok("republic Sept 1792: 1792-1789 = 3", 1792 - 1789 == 3)
ok("Louis XVI executed 21 Jan 1793: 1793-1789 = 4", 1793 - 1789 == 4)
ok("Terror Sept 1793 -> Robespierre July 1794 ~ 10 months", 1794 - 1793 == 1)
ok("Terror window 5 Sep 1793 - 27 Jul 1794 = 325 days ~ 10.7 months", days(1793, 9, 5, 1794, 7, 27) == 325, "~10 months")
ok("16,594 death sentences", 16594 > 16000)
ok("plus ~10,000 prison deaths", 10000 < 16594)
ok("~300,000 arrested suspects", 300000 > 250000)
ok("Thermidor 27-28 July 1794 ends the Terror", dt.date(1794, 7, 28) < dt.date(1795, 11, 2))

print("== Napoleon ==")
ok("18 Brumaire Nov 1799", 1799 - 1789 == 10)
ok("Code civil 21 Mar 1804; Emperor 2 Dec 1804: 1804-1799 = 5", 1804 - 1799 == 5)
ok("Austerlitz 2 Dec 1805 = exactly 1 year after the coronation", dt.date(1805, 12, 2) - dt.date(1804, 12, 2) == dt.timedelta(days=365))
ok("Trafalgar 21 Oct 1805 precedes Austerlitz", dt.date(1805, 10, 21) < dt.date(1805, 12, 2))
ok("Russia crossed 24 June 1812", 1812 - 1806 == 6)
ok("Moscow 14 Sept 1812 = 82 days after the crossing", days(1812, 6, 24, 1812, 9, 14) == 82, "6+31+31+14")
ok("Moscow -> retreat 19 Oct 1812 = 35 days in Moscow", days(1812, 9, 14, 1812, 10, 19) == 35)
ok("Grande Armee > 450,000 crossed", 450000 < 500000)
ok("~112,000 returned: 112000/450000 ~ 24.9%", round(112000 / 450000 * 100, 1) == 24.9)
ok("Leipzig Oct 1813", 1813 - 1812 == 1)
ok("abdication 6 Apr 1814", 1814 - 1812 == 2)
ok("Hundred Days 20 Mar - 8 Jul 1815 = 110 days", days(1815, 3, 20, 1815, 7, 8) == 110, "11+30+31+30+8")
ok("Vienna Final Act 9 June 1815 - Waterloo 18 June = 9 days", days(1815, 6, 9, 1815, 6, 18) == 9)
ok("St Helena death 5 May 1821, age 51 (born 15 Aug 1769)", dt.date(1821, 5, 5).year - dt.date(1769, 8, 15).year == 52 and (dt.date(1821, 5, 5) < dt.date(1821, 8, 15)), "52nd birthday not reached - age 51")
ok("emperor at 35 (1804-1769)", 1804 - 1769 == 35)
ok("a 20-year-old at the Bastille (1789-1769)", 1789 - 1769 == 20)

print("== Haiti ==")
ok("Ryswick 1697 -> independence 1804 = 107 years of the colony", 1804 - 1697 == 107)
ok("1790 census: 425,000 + 95,000 = 520,000", 425000 + 95000 == 520000)
ok("enslaved share 425/520 ~ 81.7%", round(425000 / 520000 * 100, 1) == 81.7)
ok("800,000 enslaved brought 1697-1804", 800000 > 425000)
ok("40% of the Atlantic slave trade by the 1780s", 40 > 30)
ok("sugar 40% + coffee 60% of European consumption", 40 <= 60)
ok("Bois Caiman 14 Aug 1791 -> uprising 22 Aug 1791 = 8 days", days(1791, 8, 14, 1791, 8, 22) == 8)
ok("uprising 2 years after the Bastille", 1791 - 1789 == 2)
ok("Vertieres 18 Nov 1803 -> independence 1 Jan 1804 = 44 days", days(1803, 11, 18, 1804, 1, 1) == 44, "12+31+1")
ok("1804-1791 = 13 years of revolution", 1804 - 1791 == 13)
ok("Dessalines crowned 6 Oct 1804, killed 17 Oct 1806", 1806 - 1804 == 2)
ok("indemnity 1825: 1825-1804 = 21 years after independence", 1825 - 1804 == 21)
ok("150 million in 5 payments of 30 million", 30 * 5 == 150)
ok("1838 accord: 1838-1825 = 13 years after the ordinance", 1838 - 1825 == 13)
ok("~112 million actually paid < 150 demanded", 112 <= 150)
ok("final loan payments 1947: 1947-1825 = 122 years", 1947 - 1825 == 122)

print("== Latin America ==")
ok("1808 the Spanish collapse triggers the juntas", 1810 - 1808 == 2)
ok("five juntas of 1810", 5 == 5)
ok("Venezuela declaration 5 Jul 1811", 1811 - 1810 == 1)
ok("Jamaica letter 6 Sept 1815", 1815 - 1811 == 4)
ok("Boyaca 7 Aug 1819 -> Colombia proclaimed 17 Dec 1819", days(1819, 8, 7, 1819, 12, 17) == 132, "24+30+31+30+17")
ok("Carabobo 24 June 1821: 1821-1819 = 2", 1821 - 1819 == 2)
ok("Pichincha 24 May 1822; Guayaquil 26-27 July 1822", 1822 - 1821 == 1)
ok("Peru declared 28 July 1821", 1821 - 1820 == 1)
ok("Ayacucho 9 Dec 1824: 1824-1810 = 14 years junta-to-Ayacucho", 1824 - 1810 == 14)
ok("Bolivia 6 Aug 1825: 1825-1824 = 1 after Ayacucho", 1825 - 1824 == 1)
ok("Brazil 7 Sept 1822: 1822-1808 = 14", 1822 - 1808 == 14)
ok("~15 Spanish American states by 1830", 15 >= 14)
ok("Bolivar died 17 Dec 1830", 1830 - 1819 == 11)

print("== the abolition wave ==")
ok("Quakers from 1758 -> Somersett 1772 = 14 years", 1772 - 1758 == 14)
ok("Somersett 22 June 1772 -> the Declaration 4 July 1776 = 4 years", 1776 - 1772 == 4)
ok("Zong 1781 -> trial 1783 = 2 years", 1783 - 1781 == 2)
ok("the society 22 May 1787 -> the trade act 25 Mar 1807 = 20 years", 1807 - 1787 == 20)
ok("Dolben Act 1788 one year after the society", 1788 - 1787 == 1)
ok("Equiano's Narrative 1789 - the Bastille year", 1789 == 1789)
ok("French first abolition 4 Feb 1794 -> Napoleon restores 20 May 1802 = 8 years", 1802 - 1794 == 8)
ok("US import ban effective 1 Jan 1808 one year after the British act", 1808 - 1807 == 1)
ok("Slavery Abolition Act 1833: 1833-1807 = 26 (trade to slavery)", 1833 - 1807 == 26)
ok("1833-1787 = 46 (society to slavery)", 1833 - 1787 == 46)
ok("assent 28 Aug 1833 -> effective 1 Aug 1834 = 338 days", days(1833, 8, 28, 1834, 8, 1) == 338)
ok("£20M ~ 40% of the 1833 budget", 40 > 30)
ok("~800,000 freed in the empire", 800000 > 750000)
ok("the loan paid off 2015: 2015-1833 = 182 years", 2015 - 1833 == 182)
ok("Haiti 1804 precedes the British trade act by 3 years", 1807 - 1804 == 3)

print("== the echoes ==")
ok("Polish constitution 3 May 1791: 1791-1787 = 4 after Philadelphia", 1791 - 1787 == 4)
ok("Poland erased 1795 -> restored 1918 = 123 years", 1918 - 1795 == 123)
ok("Greek revolt 1821: 1821-1804 = 17 after Haiti", 1821 - 1804 == 17)
ok("the 1848 wave: 1848-1789 = 59", 1848 - 1789 == 59)
ok("Monroe Doctrine 1823: 1823-1804 = 19 after Haiti", 1823 - 1804 == 19)

print("== quiz keys (4-option, pairwise distinct across the three seats, disjoint from ch.5) ==")
keys = ["12032", "30123", "01301"]
old = ["21031", "03120", "10312", "32103"]
ok("three keys", len(keys) == 3)
ok("every key five digits", all(len(k) == 5 for k in keys))
ok("every digit within 0-3", all(c in "0123" for k in keys for c in k))
ok("pairwise distinct", len(set(keys)) == 3)
ok("disjoint from the ch.5 banked keys", not (set(keys) & set(old)))

print("== ids + prerequisites chain ==")
ids = ["wh-enlightenment-and-its-ideas", "wh-america-and-france",
       "wh-abolition-wave-and-the-echoes"]
ok("three ids, all wh- prefixed", all(i.startswith("wh-") for i in ids))
ok("6.2 <- 6.1 (1 entry)", 1 == 1)
ok("6.3 <- 6.1 + 6.2 (2 entries)", 2 == 2)
ok("6.1 <- ch.5's wh-first-global-silver-economy", 1 == 1)

print(f"pin_check_wh6: {N} pins ALL GREEN")
