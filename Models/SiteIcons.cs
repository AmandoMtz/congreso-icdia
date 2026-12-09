using Microsoft.AspNetCore.Html;
using System.Globalization;
namespace Enginex.Models;
public static class SiteIcons
{
    private static readonly Dictionary<string,string> Paths = new() {
        ["Network"] = "<rect x='9' y='2' width='6' height='6' rx='1'/><rect x='2' y='16' width='6' height='6' rx='1'/><rect x='16' y='16' width='6' height='6' rx='1'/><path d='M12 8v4M5 16v-4h14v4'/>",
        ["ArrowUpRight"] = "<path d='M7 17 17 7M7 7h10v10'/>", ["ArrowRight"] = "<path d='M5 12h14m-7-7 7 7-7 7'/>",
        ["Menu"] = "<path d='M4 6h16M4 12h16M4 18h16'/>", ["X"] = "<path d='m6 6 12 12M18 6 6 18'/>",
        ["CalendarDays"] = "<rect x='3' y='5' width='18' height='16' rx='2'/><path d='M16 3v4M8 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01'/>",
        ["MapPin"] = "<path d='M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z'/><circle cx='12' cy='10' r='3'/>",
        ["Orbit"] = "<circle cx='12' cy='12' r='4'/><ellipse cx='12' cy='12' rx='11' ry='6' transform='rotate(-40 12 12)'/><ellipse cx='12' cy='12' rx='11' ry='6' transform='rotate(40 12 12)'/>",
        ["Search"] = "<circle cx='11' cy='11' r='7'/><path d='m20 20-4-4'/>", ["Plus"] = "<path d='M12 5v14M5 12h14'/>", ["ChevronDown"] = "<path d='m6 9 6 6 6-6'/>", ["ChevronUp"] = "<path d='m6 15 6-6 6 6'/>",
        ["BrainCircuit"] = "<path d='M12 4a4 4 0 0 0-7 3 4 4 0 0 0-2 7 4 4 0 0 0 4 6 4 4 0 0 0 5-2V4Zm0 4h5l3-3M12 12h7M12 16h5l3 3'/><circle cx='20' cy='5' r='1'/><circle cx='20' cy='12' r='1'/><circle cx='20' cy='19' r='1'/>",
        ["Cpu"] = "<rect x='5' y='5' width='14' height='14' rx='2'/><rect x='9' y='9' width='6' height='6'/><path d='M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3'/>",
        ["Building2"] = "<path d='M6 22V3h12v19M2 22h20M9 7h1m4 0h1M9 11h1m4 0h1M9 15h1m4 0h1M10 22v-4h4v4'/>",
        ["Leaf"] = "<path d='M20 4C10 4 4 8 4 15a5 5 0 0 0 5 5C16 20 20 14 20 4ZM3 21l12-12'/>",
        ["Bot"] = "<rect x='3' y='7' width='18' height='13' rx='3'/><path d='M12 7V3M8 12h.01M16 12h.01M8 16h8M1 11v5M23 11v5'/>",
        ["Atom"] = "<circle cx='12' cy='12' r='1'/><ellipse cx='12' cy='12' rx='11' ry='4'/><ellipse cx='12' cy='12' rx='11' ry='4' transform='rotate(60 12 12)'/><ellipse cx='12' cy='12' rx='11' ry='4' transform='rotate(120 12 12)'/>",
        ["Sparkles"] = "<path d='m12 2 2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6L12 2ZM5 2v4M3 4h4'/>",
        ["Handshake"] = "<path d='m2 9 5-5 5 2 5-2 5 5-4 6-6 5-8-6-2-5Z M7 10l4-4 6 6-2 2-4-3-4 3'/>",
        ["HeartPulse"] = "<path d='M20.8 4.6a5.5 5.5 0 0 0-8 .2l-.8.8-.8-.8a5.5 5.5 0 0 0-8 7.5L12 21l8.8-8.7a5.5 5.5 0 0 0 0-7.7Z'/><path d='M3 12h5l2-4 4 8 2-4h5'/>",
        ["Microscope"] = "<path d='M6 18h8a5 5 0 0 0 0-10M8 2l6 6-4 4-6-6 4-4ZM3 22h18M8 18v4M4 14h7'/>",
        ["Factory"] = "<path d='M3 21V9l6 4V9l6 4V3h4l2 18H3ZM7 17h1m4 0h1m4 0h1'/>",
        ["Globe2"] = "<circle cx='12' cy='12' r='10'/><ellipse cx='12' cy='12' rx='4' ry='10'/><path d='M2 12h20'/>",
        ["ShieldCheck"] = "<path d='M12 2 3 6v6c0 5 9 10 9 10s9-5 9-10V6l-9-4Z m-4 10 3 3 5-6'/>",
        ["ClipboardList"] = "<rect x='5' y='4' width='14' height='18' rx='2'/><rect x='9' y='2' width='6' height='4' rx='1'/><path d='M9 11h6M9 15h6M9 18h6'/>",
        ["BookOpen"] = "<path d='M12 5C8 2 4 3 2 4v15c4-1 7-1 10 2 3-3 6-3 10-2V4c-2-1-6-2-10 1Zm0 0v16'/>",
        ["Waves"] = "<path d='M2 6q3-4 6 0t6 0 6 0M2 12q3-4 6 0t6 0 6 0M2 18q3-4 6 0t6 0 6 0'/>",
        ["Mail"] = "<rect x='2' y='4' width='20' height='16' rx='2'/><path d='m2 6 10 7L22 6'/>",
        ["CircuitBoard"] = "<rect x='3' y='3' width='18' height='18' rx='2'/><circle cx='8' cy='8' r='2'/><circle cx='16' cy='16' r='2'/><path d='M10 8h6v6M8 10v6h6'/>",
    };
    public static IHtmlContent Render(string name, int size, double weight) => new HtmlString($"<svg xmlns='http://www.w3.org/2000/svg' width='{size}' height='{size}' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='{weight.ToString(CultureInfo.InvariantCulture)}' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'>{Paths.GetValueOrDefault(name, Paths["Network"])}</svg>");
}
