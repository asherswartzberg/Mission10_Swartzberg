using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Mission10_Swartzberg.Data;

namespace Mission10_Swartzberg.Controllers
{
    [Route("[controller]")]
    [ApiController]
    public class BowlingController : ControllerBase
    {
        private BowlingDbContext _context;
        public BowlingController(BowlingDbContext context)
        {
            _context = context;
        }
        [HttpGet(Name = "GetBowling")]
        public IEnumerable<Bowler> Get()
        {
            var BowlingList = _context.Bowlers
                .Include(x => x.Team).ToList();
            
            return BowlingList;
        }
    }
}
