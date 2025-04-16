using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GateVision.Domain.Models
{
    public abstract class BaseEntity
    {
        public int Id { get; set; }
        public virtual bool IsEnabled { get; set; }
        public virtual int? SortOrder { get; set; }
        public string CreatedBy { get; set; }
        public virtual DateTime CreatedOn { get; set; }
        public string UpdatedBy { get; set; }
        public virtual DateTime? UpdatedOn { get; set; }
    }
}
