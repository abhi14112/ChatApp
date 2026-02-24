using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ChatApp.Domain.Common
{
    public abstract class BaseAuditableEntity:BaseEntity
    {
        public DateTime CreatedAtUtc { get; protected set; }
        public DateTime? UpdatedAtUtc { get; protected set; }
        protected BaseAuditableEntity()
        {
            CreatedAtUtc = DateTime.UtcNow;
        }
        protected void MarkUpdated()
        {
            UpdatedAtUtc = DateTime.UtcNow;
        }
    }
}
