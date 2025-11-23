using DrinkEndpoint.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace DrinkEndpoint.Controllers
{

    [ApiController]
    [Route("api/[controller]")]
    public class UserAccountController: ControllerBase
    {
        private readonly DrinkContext _context;
        private readonly IConfiguration _config;
 
        public UserAccountController(DrinkContext context, IConfiguration config) 
        {
            _context = context;
            _config = config;
        }

        [HttpPost("signup")]
        public IActionResult SignUp([FromBody] UserAccount user) 
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            user.Password = BCrypt.Net.BCrypt.HashPassword(user.Password);

            _context.UserAccounts.Add(user);
            _context.SaveChanges();

            return Ok(new { Message = "User registered successfully", user });
        }


        [HttpPost("signin")]

        public IActionResult Login([FromBody] UserLogin login)
        {
            var user = _context.UserAccounts.FirstOrDefault(u => u.Username == login.Username);

            if(user == null)
            {
                return Unauthorized("User not found");
            }

            bool valid = BCrypt.Net.BCrypt.Verify(login.Password, user.Password);  // both compare each other

            if (!valid)
            {
                return Unauthorized("Invalid password");
            }

            // read jwt setting from appsetting.json
            var jwtKey = _config["Jwt:key"];
            var jwtIssuer = _config["Jwt:Issuer"];
            var expireHours = int.Parse(_config["Jwt:ExpireHours"]);

            //create JWT claimns
            var claims = new[]
            {
                new System.Security.Claims.Claim(System.IdentityModel.Tokens.Jwt.JwtRegisteredClaimNames.Sub, user.Username),
                new System.Security.Claims.Claim("UserId", user.Id.ToString())
            };

            //create signin credentail
            var key = new Microsoft.IdentityModel.Tokens.SymmetricSecurityKey(System.Text.Encoding.UTF8.GetBytes(jwtKey));     // symmetricsecuritykey prvide secret key for signature
            var creds = new Microsoft.IdentityModel.Tokens.SigningCredentials(key, Microsoft.IdentityModel.Tokens.SecurityAlgorithms.HmacSha256);   //signingcredential tell JWT how to sign the token (using HMACSHA256)


            // generate token
            var token = new System.IdentityModel.Tokens.Jwt.JwtSecurityToken(
            issuer: jwtIssuer,    
            audience: jwtIssuer,
            claims: claims,
            expires: DateTime.Now.AddHours(expireHours),
            signingCredentials: creds
            );

            var jwt = new System.IdentityModel.Tokens.Jwt.JwtSecurityTokenHandler().WriteToken(token);

            return Ok(new {
                Token = jwt,
                userId = user.Id,
                name = user.Username,
                Message = "Login"
            });
        }

        [HttpGet("getuser/{id}")]
        public async Task<IActionResult> ViewUserById(int id)
        {
            var users = await _context.UserAccounts.FindAsync(id);

            if (users == null) return NotFound("Patient not found!");

            return Ok(users);
        }


        [HttpPut("{id}")]
        
        public async Task<IActionResult> Put(int id, [FromBody] UserUpdate userUpdate)
        {
        
            var existingUserAccount = await _context.UserAccounts.FindAsync(id);
            if(existingUserAccount == null){
                return NotFound("UserAccount not found!");
            }

            existingUserAccount.Username = userUpdate.Username ?? existingUserAccount.Username;
            existingUserAccount.Phone = userUpdate.Phone ?? existingUserAccount.Phone;
            existingUserAccount.Location = userUpdate.Location ?? existingUserAccount.Location;
       

            await _context.SaveChangesAsync();
            return Ok(existingUserAccount);
        }
        
    }
}
