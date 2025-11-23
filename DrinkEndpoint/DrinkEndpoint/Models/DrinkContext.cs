using Microsoft.EntityFrameworkCore;

namespace DrinkEndpoint.Models
{
    public class DrinkContext:DbContext
    {

      public DbSet<Drink> Drinks { get; set; }
      public DbSet<Order> Orders { get; set; }
      public DbSet<OrderItem> OrderItems { get; set; }
      public DbSet<UserAccount> UserAccounts { get; set; }
      public DrinkContext(DbContextOptions option): base(option) { }
        
    }
}
