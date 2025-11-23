namespace DrinkEndpoint.Models
{
    public class DrinkUploadModel
    {
        public string DrinkName { get; set; } = string.Empty;
        public decimal Price { get; set; }
        public string? Description { get; set; }
        public string? Barcode { get; set; }
        public IFormFile? ImageFile { get; set; }
    }
}
