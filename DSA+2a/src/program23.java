import java.util.LinkedList;

public class program23 {

    static int findMiddle(LinkedList<Integer> list) {
        int midIndex = list.size() / 2;
        return list.get(midIndex);
    }

    public static void main(String[] args) {

        LinkedList<Integer> list = new LinkedList<>();
        list.add(1);
        list.add(2);
        list.add(3);
        list.add(4);
        list.add(5);

        System.out.println("Middle: " + findMiddle(list));
    }
}