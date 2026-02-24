using ChatApp.Domain.Common;
using ChatApp.Domain.Enums;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ChatApp.Domain.Entities
{
    public class Message:BaseAuditableEntity
    {
        public Guid ConversationId { get; private set; }
        public Guid SenderId { get; private set; } 
        public string Content { get; private set; }
        public MessageStatus Status { get; private set; }
        private Message() { }
        internal Message(Guid conversationId, Guid senderId,string content)
        {
            if(string.IsNullOrWhiteSpace(content))
                throw new ArgumentNullException("Message cannot be empty");
            ConversationId = conversationId;
            SenderId = senderId;
            Content = content;
            Status = MessageStatus.Sent;
        }
        public void MarkAsRead()
        {
            Status = MessageStatus.Read;
            MarkUpdated();
        }
    }
}
