using DrinkEndpoint.Models;
using Microsoft.AspNetCore.Mvc;

namespace DrinkEndpoint.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class OrderController : Controller
    {
        private readonly DrinkContext _context;

        public OrderController(DrinkContext context)
        {
            _context = context;
        }

        [HttpPost("create")]

        public async Task<IActionResult> CreateOrder([FromBody] Order order)
        {
           
            if (order == null || order.OrderItems.Count == 0)
            {
                return BadRequest("Order is empty");
            }

            order.TotalAmount = order.OrderItems.Sum(i => i.Price * i.Quantity);
            order.OrderDate = DateTime.Now;

            _context.Orders.Add(order);
            await _context.SaveChangesAsync();

            return Ok(new { orderId = order.Id, total = order.TotalAmount });

        }
    }
}
