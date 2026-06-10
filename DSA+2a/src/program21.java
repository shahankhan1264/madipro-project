import java.util.LinkedList;



public class program21 {
    public static void main(String[] args) {

        LinkedList<Integer> list = new LinkedList<>();

        list.add(1);
        list.add(2);
        list.add(3);
        list.add(4);

        System.out.println("Before Reverse: " + list);

        // manual reverse
        LinkedList<Integer> reversed = new LinkedList<>();

        for (int i = 0; i < list.size(); i++) {
            reversed.addFirst(list.get(i));
        }

        System.out.println("After Reverse: " + reversed);
    }
}
