using System.Text.Json;
using Microsoft.AspNetCore.Mvc.RazorPages;
using Microsoft.Extensions.Options;
using Microsoft.AspNetCore.Html;
namespace Enginex.Models;

public sealed class ConferenceOptions
{
    public string DateEs { get; set; } = "Fecha por confirmar";
    public string DateEn { get; set; } = "Date to be confirmed";
    public string VenueEs { get; set; } = "Tampico, México · sede por confirmar";
    public string VenueEn { get; set; } = "Tampico, Mexico · venue to be confirmed";
    public string RegistrationUrl { get; set; } = "";
    public string ContactEmail { get; set; } = "";
    public string ProgramUrl { get; set; } = "";
}
public sealed class ConferenceContent
{
    public JsonElement Root { get; }
    public ConferenceContent(string root) { using var document = JsonDocument.Parse(File.ReadAllText(Path.Combine(root, "Data", "content.json"))); Root = document.RootElement.Clone(); }
}
public sealed class ConferencePage : PageModel
{
    private readonly ConferenceContent content;
    public ConferenceOptions Config { get; }
    public ConferencePage(ConferenceContent content, IOptions<ConferenceOptions> options) { this.content = content; Config = options.Value; }
    public string Lang => Request.Query["idioma"].ToString() == "en" ? "en" : "es";
    public bool Spanish => Lang == "es";
    public string L(string es, string en) => Spanish ? es : en;
    public JsonElement Conference => content.Root.GetProperty("conference");
    public string C(string key) => Conference.GetProperty(key).GetString() ?? "";
    public string Local(string key) => Conference.GetProperty(key).GetProperty(Lang).GetString() ?? "";
    public string T(string key) => content.Root.GetProperty("ui").GetProperty(Lang).GetProperty(key).GetString() ?? "";
    public JsonElement[] Tracks => Conference.GetProperty("tracks").EnumerateArray().ToArray();
    public JsonElement[] Values => Conference.GetProperty("values").EnumerateArray().ToArray();
    public JsonElement[] Details => content.Root.GetProperty("details").GetProperty(Lang).EnumerateArray().ToArray();
    public JsonElement[] Calls => content.Root.GetProperty("call").GetProperty(Lang).EnumerateArray().ToArray();
    public JsonElement[] Steps => content.Root.GetProperty("registration").GetProperty(Lang).EnumerateArray().ToArray();
    public JsonElement[] Faq => content.Root.GetProperty("ui").GetProperty(Lang).GetProperty("faq").EnumerateArray().ToArray();
    public static string S(JsonElement item, string key) => item.GetProperty(key).GetString() ?? "";
    public string Current => (Request.Path.Value ?? "/").TrimEnd('/').ToLowerInvariant() switch { "" or "/index" => "/", "/about" => "/about/", "/research-tracks" => "/research-tracks/", "/call-for-papers" => "/call-for-papers/", "/conference" => "/conference/", "/contact" => "/contact/", "/participate" => "/participate/", _ => "/" };
    public (string Path, string Label)[] Navigation => new[] { ("/", T("navHome")), ("/about/", T("navAbout")), ("/research-tracks/", T("navTracks")), ("/call-for-papers/", L("Convocatoria", "Call for Papers")), ("/conference/", T("navDetails")), ("/contact/", T("navContact")), ("/participate/", T("navJoin")) };
    public string PageTitle => Navigation.First(n => n.Path == Current).Label;
    public string Link(string path) => path + (Spanish ? "" : "?idioma=en");
    public string LanguageLink => Current + (Spanish ? "?idioma=en" : "");
    public string Date => Spanish ? Config.DateEs : Config.DateEn;
    public string Venue => Spanish ? Config.VenueEs : Config.VenueEn;
    public void OnGet() { }
    public IHtmlContent Icon(string name, int size = 24, double weight = 2) => SiteIcons.Render(name, size, weight);
}
