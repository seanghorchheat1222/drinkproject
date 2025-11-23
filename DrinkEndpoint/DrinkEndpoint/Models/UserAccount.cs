namespace DrinkEndpoint.Models
{
    public class UserAccount
    {
        public int Id { get; set; }
        public required string Username { get; set; }
        public string? Phone { get; set; }
        public required string Password { get; set; }
        public string? Location { get; set; }
    }
}
