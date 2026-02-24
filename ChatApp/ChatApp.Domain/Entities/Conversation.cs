using ChatApp.Domain.Common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Reflection.Metadata;
using System.Text;
using System.Threading.Tasks;

namespace ChatApp.Domain.Entities
{
    public class Conversation:BaseAuditableEntity
    {
        private readonly List<Message> _messages = new();
        private readonly List<ConversationParticipant> _participants = new();
        public string Title { get; private set; }
        public IReadOnlyCollection<Message> Messages
            => _messages.AsReadOnly();
        public IReadOnlyCollection<ConversationParticipant> Participants
            => _participants.AsReadOnly();
        private Conversation() { }

        public Conversation(string title)
        {
            Title = title;
        }
        public void AddParticipant(Guid userId)
        {
            if (_participants.Any(x => x.UserId == userId))
                throw new InvalidOperationException("User already in conversation");
            _participants.Add(new ConversationParticipant(Id, userId));
        }
        public void SendMessage(Guid senderId, string content)
        {
            if (!_participants.Any(x => x.UserId == senderId))
                throw new InvalidOperationException("User not part of conversation");

            var message = new Message(Id, senderId, content);
            _messages.Add(message);
        }
    }
}
