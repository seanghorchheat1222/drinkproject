using DrinkEndpoint.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace DrinkEndpoint.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class DrinkController:ControllerBase
    {
        private readonly DrinkContext _context;

        public DrinkController(DrinkContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> Get()
        {  

            var drinks = await _context.Drinks.ToListAsync();
            var baseUrl = $"{Request.Scheme}://{Request.Host}";

            var result = drinks.Select(d => new
            {
                d.Id,
                d.DrinkName,
                d.Price,
                d.Description,
                d.Barcode,
                ImageUrl = string.IsNullOrEmpty(d.ImageUrl) ? null : baseUrl + d.ImageUrl
            });
            return Ok(result);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var drink = await _context.Drinks.FindAsync(id);
            if(drink == null)
            {
                return NotFound("Drink not found!");
            }

            var baseUrl = $"{Request.Scheme}://{Request.Host}";
            return Ok(new 
            { 
            drink.Id,
            drink.DrinkName,
            drink.Price,
            drink.Description,
            drink.Barcode,
            imageUrl = string.IsNullOrEmpty(drink.ImageUrl) ? null : baseUrl + drink.ImageUrl,
            });

        }




        [HttpPost]
        public async Task<IActionResult> Post([FromForm] DrinkUploadModel model)   // FromForm using with file upload
        {   

            if(model == null)
            {
                return BadRequest("Invalid data.");
            }

            string? imagePath = null;

            if(model.ImageFile != null && model.ImageFile.Length > 0)
            {
                var folderPath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "images");
                if (!Directory.Exists(folderPath)) Directory.CreateDirectory(folderPath);

                var fileName = $"{Guid.NewGuid()}{Path.GetExtension(model.ImageFile.FileName)}";
                var filePath = Path.Combine(folderPath, fileName);

                using (var stream = new FileStream(filePath, FileMode.Create))
                {
                    await model.ImageFile.CopyToAsync(stream);
                }

                imagePath = $"/images/{fileName}";
            }

            var drink = new Drink
            {
                DrinkName = model.DrinkName,
                Price = model.Price,
                Description = model.Description,
                Barcode = model.Barcode,
                ImageUrl = imagePath,
            };



            await _context.Drinks.AddAsync(drink);
            await _context.SaveChangesAsync();

            var baseUrl = $"{Request.Scheme}://{Request.Host}";
            return Ok(new 
            { 
                drink.Id,
                drink.DrinkName,
                drink.Price,
                drink.Description,
                drink.Barcode,
                imageUrl = imagePath != null ? baseUrl + imagePath : null,
            });

        }

        [HttpPut("{id}")]

        public async Task<IActionResult> Update(int id, [FromForm] DrinkUploadModel model)
        {
            if(model == null)
            {
                return BadRequest("Drink is invalid!");
            }

            //check if drink existing

            var drink = await _context.Drinks.FindAsync(id);
            if(drink == null)
            {
                return NotFound("Drink not found!");
            }

            //update property

            drink.DrinkName = model.DrinkName;
            drink.Price = model.Price;
            drink.Description = model.Description;
            drink.Barcode = model.Barcode;

            if (model.ImageFile != null && model.ImageFile.Length > 0)
            {
                var folderPath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "images");
                if (!Directory.Exists(folderPath)) 
                    Directory.CreateDirectory(folderPath);

               
                // delete old image if it exits
                if (!string.IsNullOrEmpty(drink.ImageUrl))
                {
                    var oldImagePath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", drink.ImageUrl.TrimStart('/'));
                    if (System.IO.File.Exists(oldImagePath))
                        System.IO.File.Delete(oldImagePath);
                }

       
                var fileName = $"{Guid.NewGuid()}{Path.GetExtension(model.ImageFile.FileName)}";
                var filePath = Path.Combine(folderPath, fileName);

                using (var stream = new FileStream(filePath, FileMode.Create))
                {

                    await model.ImageFile.CopyToAsync(stream);

                }

                drink.ImageUrl = $"/images/{fileName}";
            }

            _context.Drinks.Update(drink);
            await _context.SaveChangesAsync();

            var baseUrl = $"{Request.Scheme}://{Request.Host}";
            return Ok(new
            {
                drink.Id,
                drink.DrinkName,
                drink.Price,
                drink.Description,
                drink.Barcode,
                imageUrl = string.IsNullOrEmpty(drink.ImageUrl) ? null : baseUrl + drink.ImageUrl
            });

        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var drink = await _context.Drinks.FindAsync(id);
            if (drink == null) return NotFound("Drink not found!");


            if (!string.IsNullOrEmpty(drink.ImageUrl))
            {
                var imagePath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", drink.ImageUrl.TrimStart('/'));
                if (System.IO.File.Exists(imagePath))
                {
                    System.IO.File.Delete(imagePath);
                }

            }

            _context.Drinks.Remove(drink);
            await _context.SaveChangesAsync();

            return Ok(new { message = $"Drink with ID {id} has been delted successfully!"});
        }

        
    }
}
