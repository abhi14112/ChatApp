using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ChatApp.Domain.Entities
{
    public class ConversationParticipant
    {
        public Guid ConversationId { get; private set; }
        public Guid UserId { get; private set; }
        public Conversation Conversation { get; private set; }
        public User User { get; private set; }
        private ConversationParticipant() { }
        internal ConversationParticipant(Guid guid, Guid userId)
        {
            ConversationId = guid;
            UserId = userId;
        }
    }
}
