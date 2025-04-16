using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GateVision.Domain.Models
{
    public class ActionStatus : BaseEntity
    {
        public int Id { get; set; }
        public string Action { get; set; }
        public int HeaderId { get; set; }

    }
}
