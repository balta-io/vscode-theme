using System.Text.RegularExpressions;

namespace Balta.Courses;

/// <summary>Um curso da plataforma balta.</summary>
[Serializable]
public sealed record Course(Guid Id, string Title, decimal Price)
{
    private const int MaxTitleLength = 120;
    private static readonly Regex Slug = new(@"^[a-z0-9\-]+$");

    public bool IsFree => Price == 0m;

    public static Course Create(string title, decimal price)
    {
        if (string.IsNullOrWhiteSpace(title) || title.Length > MaxTitleLength)
            throw new ArgumentException($"Título inválido: {title}", nameof(title));

        return new Course(Guid.NewGuid(), title.Trim(), price);
    }
}
